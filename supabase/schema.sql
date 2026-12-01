-- Sexkúl MR storefront schema
-- Run in Supabase Dashboard > SQL Editor on a new project.

create extension if not exists pgcrypto;

create type public.user_role as enum ('admin', 'member');
create type public.order_status as enum ('pending', 'paid', 'processing', 'shipped', 'completed', 'cancelled', 'refunded');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  role public.user_role not null default 'member',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  price_cents integer not null check (price_cents >= 0),
  image_url text,
  inventory integer not null default 0 check (inventory >= 0),
  active boolean not null default true,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.blog_posts (
  author_name text not null default 'Sexkúl MR',
  post_date date not null default current_date,
  id uuid primary key default gen_random_uuid(),
  author_id uuid references public.profiles(id) on delete set null default auth.uid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_image_url text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete restrict,
  stripe_checkout_session_id text not null unique,
  stripe_payment_intent_id text,
  status public.order_status not null default 'pending',
  total_cents integer not null check (total_cents >= 0),
  currency text not null default 'usd',
  confirmation_sent_at timestamptz,
  shipping_name text,
  shipping_address jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price_cents integer not null check (unit_price_cents >= 0),
  unique(order_id, product_id)
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, full_name, avatar_url)
  values(new.id, coalesce(new.raw_user_meta_data->>'full_name',''), new.raw_user_meta_data->>'avatar_url')
  on conflict(id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;
create trigger profiles_updated before update on public.profiles for each row execute function public.touch_updated_at();
create trigger products_updated before update on public.products for each row execute function public.touch_updated_at();
create trigger posts_updated before update on public.blog_posts for each row execute function public.touch_updated_at();
create trigger orders_updated before update on public.orders for each row execute function public.touch_updated_at();

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.blog_posts enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Profiles are visible to owner" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "Members update own profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));
create policy "Public reads active products" on public.products for select using (active or public.is_admin());
create policy "Admins create products" on public.products for insert with check (public.is_admin());
create policy "Admins update products" on public.products for update using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete products" on public.products for delete using (public.is_admin());
create policy "Public reads published posts" on public.blog_posts for select using (published or public.is_admin());
create policy "Admins create posts" on public.blog_posts for insert with check (public.is_admin());
create policy "Admins update posts" on public.blog_posts for update using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete posts" on public.blog_posts for delete using (public.is_admin());
create policy "Members read own orders" on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy "Members read own items" on public.order_items for select using (exists(select 1 from public.orders where orders.id = order_items.order_id and (orders.user_id = auth.uid() or public.is_admin())));

-- Atomic and idempotent Stripe fulfillment. Called only by the server-side service role.
-- Run once in the Supabase SQL Editor before using the updated checkout/history.
alter table public.order_items add column if not exists stripe_product_id text;

create or replace function public.fulfill_stripe_order(
  p_user_id uuid,
  p_checkout_session_id text,
  p_payment_intent_id text,
  p_total_cents integer,
  p_currency text,
  p_shipping_name text,
  p_shipping_address jsonb,
  p_items jsonb
)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_order_id uuid;
  v_owner uuid;
  v_item jsonb;
  v_product_id uuid;
begin
  -- Serialize webhook, redirect and history recovery for the same purchase.
  perform pg_advisory_xact_lock(hashtextextended(p_checkout_session_id, 0));
  select id, user_id into v_order_id, v_owner from public.orders
    where stripe_checkout_session_id = p_checkout_session_id;
  if v_order_id is not null then
    if v_owner is distinct from p_user_id then raise exception 'Order ownership mismatch'; end if;
    return v_order_id;
  end if;

  insert into public.orders(user_id, stripe_checkout_session_id, stripe_payment_intent_id,
    status, total_cents, currency, shipping_name, shipping_address)
  values(p_user_id, p_checkout_session_id, p_payment_intent_id, 'paid',
    p_total_cents, p_currency, p_shipping_name, p_shipping_address)
  returning id into v_order_id;

  for v_item in select * from jsonb_array_elements(p_items) loop
    v_product_id := null;
    -- Preserve references to legacy database products without casting Stripe IDs.
    if v_item->>'product_id' ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then
      select id into v_product_id from public.products
        where id = (v_item->>'product_id')::uuid;
    end if;
    insert into public.order_items(order_id, product_id, stripe_product_id,
      product_name, quantity, unit_price_cents)
    values(v_order_id, v_product_id,
      case when v_item->>'product_id' like 'prod_%' then v_item->>'product_id' end,
      v_item->>'product_name', (v_item->>'quantity')::integer,
      (v_item->>'unit_price_cents')::integer);
  end loop;
  return v_order_id;
end;
$$;
revoke all on function public.fulfill_stripe_order(uuid,text,text,integer,text,text,jsonb,jsonb) from public, anon, authenticated;
grant execute on function public.fulfill_stripe_order(uuid,text,text,integer,text,text,jsonb,jsonb) to service_role;


grant usage on schema public to anon, authenticated;
grant select on public.products, public.blog_posts to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant insert, update, delete on public.products, public.blog_posts to authenticated;
grant select on public.orders, public.order_items to authenticated;

insert into public.products(name, slug, description, price_cents, image_url, inventory, active, featured) values
('Boricuir Memory','boricuir-memory','Juego de memoria con 80 pares para aprender, conversar y celebrar nuestras identidades boricuas y cuir.',3200,'/images/sex-education-tools.jpg',30,true,true),
('Sexplora','sexplora','Libro de actividades sobre identidad, género, feminismo, orientaciones sexuales y salud sexual.',2400,'/images/mitchell-portrait.jpg',20,true,true),
('Conocimiento sexual','conocimiento-sexual','Libro de colorear para aprender conceptos de sexualidad humana de forma creativa.',1800,'/images/sex-education-tools.jpg',25,true,false),
('Hola, yo soy…','hola-yo-soy','Herramienta educativa para conversar sobre productos de recolección menstrual.',1600,'/images/mitchell-stage.jpg',18,true,false),
('Kit para educadores','kit-educadores','Selección de recursos Sexkúl para abrir conversaciones seguras y culturalmente pertinentes.',6800,'/images/mitchell-portrait.jpg',12,true,true)
on conflict(slug) do nothing;

insert into public.blog_posts(title, slug, excerpt, content, cover_image_url, published, published_at) values
('El juego también enseña','el-juego-tambien-ensena','Cómo la curiosidad, la creatividad y el ocio saludable pueden abrir conversaciones importantes.','Aprender sobre sexualidad no tiene que sentirse como un examen. El juego reduce la tensión, despierta preguntas y crea un espacio para conversar desde la curiosidad.\n\nEn Sexkúl diseñamos herramientas fundamentadas en investigación y evidencia, pero hechas para sentirse cercanas, alegres y culturalmente pertinentes.','/images/sex-education-tools.jpg',true,now()),
('Hablar de sexualidad con jóvenes','hablar-sexualidad-jovenes','Tres principios para acompañar conversaciones honestas, inclusivas y apropiadas para cada etapa.','Escuchar sin asumir, ofrecer información clara y reconocer cuándo necesitamos buscar una fuente confiable son prácticas esenciales.\n\nLas conversaciones más útiles no ocurren una sola vez: se construyen con presencia, respeto y continuidad.','/images/mitchell-stage.jpg',true,now() - interval '14 days')
on conflict(slug) do nothing;

-- After creating your own account, promote it once using the SQL Editor:
-- update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'TU_EMAIL');

-- Updates only the two existing posts; preserves author, date, slug and publication state.
begin;
update public.blog_posts set
  title = $sexkul$El juego también enseña$sexkul$,
  excerpt = $sexkul$Juegos, lecturas y actividades que abren conversaciones respetuosas sobre emociones, límites y sexualidad humana.$sexkul$,
  content = $sexkul$<p><strong>El juego puede ser una invitación a conversar sin convertir cada pregunta en un examen.</strong> Cuando compartimos cartas, leemos una historia o inventamos una escena, aparece una oportunidad para escuchar cómo pensamos, qué sentimos y qué necesitamos entender mejor. La diversión y el cuidado pueden compartir la misma mesa.</p>
<p>En Sexkúl, aprender sobre sexualidad humana también significa hablar de identidad, emociones, vínculos, respeto y bienestar. Una herramienta lúdica puede ayudarnos a explorar estos temas, siempre que la actividad sea apropiada para la edad y esté acompañada por una persona que escuche con atención.</p>
<h2>Una mesa de juego también es un espacio de encuentro</h2>
<p>Antes de comenzar, importa más el acuerdo que la competencia. ¿Podemos pasar una pregunta? ¿Cómo reaccionaremos si alguien se equivoca? ¿Qué haremos si una palabra nos incomoda? Explicar estas posibilidades ayuda a que participar sea una elección y a que nadie tenga que exponer su vida para pertenecer al grupo.</p>
<ul><li><strong>Derecho a pasar:</strong> cualquier persona puede observar o no responder, sin explicar sus motivos.</li><li><strong>Respeto por la diferencia:</strong> no usamos una identidad, un cuerpo o una experiencia como motivo de burla.</li><li><strong>Preguntas sin presión:</strong> conversamos sobre situaciones imaginadas y conceptos; no pedimos confesiones.</li><li><strong>Tiempo para pensar:</strong> una pausa también forma parte del aprendizaje.</li></ul>
<h2>Tres maneras de convertir la curiosidad en conversación</h2>
<h3>1. Encontrar un par y construir una idea</h3>
<p>En un juego de memoria, encontrar dos imágenes iguales puede ser solo el comienzo. Después de una pareja, podemos preguntar: «¿Qué observas?», «¿Qué palabra relacionas con esta imagen?» o «¿Qué te gustaría investigar?». No hace falta convertir cada turno en una lección larga: una pregunta clara puede abrir suficiente espacio.</p>
<p>Si surge información incorrecta, podemos reconocer el intento y revisar el concepto: «Gracias por compartirlo. Esa idea circula mucho; vamos a mirar qué significa realmente». Corregir con respeto permite que la duda siga siendo bienvenida. Evitemos presentar una carta como si resumiera a todas las personas de una comunidad.</p>
<h3>2. Leer y mirar desde otra perspectiva</h3>
<p>Un cuento o una ilustración permite hablar de personajes sin señalar a nadie del grupo. Podemos explorar qué siente una persona, si sus límites fueron escuchados o qué apoyo necesitaría. Preguntas como «¿Cómo podría pedir ayuda este personaje?» invitan a imaginar respuestas concretas, en lugar de buscar una única respuesta perfecta.</p>
<p>La lectura compartida también admite distintas formas de participar: señalar una imagen, dibujar una emoción o escuchar. Podemos ofrecer letra más grande, leer en voz alta o describir las imágenes. Adaptar la actividad no le quita valor; amplía quién puede disfrutarla.</p>
<h3>3. Crear una respuesta en equipo</h3>
<p>Propón una situación cotidiana: alguien quiere abrazar a un personaje que prefiere saludar con la mano. El grupo puede inventar dos finales respetuosos. Así practicamos que pedir permiso, aceptar un «no» y ofrecer alternativas son acciones que se pueden ensayar en la vida diaria.</p>
<blockquote><p>La pregunta más útil no siempre es «¿quién ganó?». A veces es «¿qué descubrimos y cómo nos cuidamos mientras jugábamos?».</p></blockquote>
<h2>Una actividad breve para empezar</h2>
<ol><li><strong>Elige:</strong> comparte una carta o una página adecuada para el grupo.</li><li><strong>Observa:</strong> deja un momento para mirar antes de explicar.</li><li><strong>Pregunta:</strong> «¿Qué necesita este personaje para sentirse respetado?».</li><li><strong>Conecta:</strong> imaginen una acción pequeña que puedan practicar, como preguntar antes de tomar un objeto ajeno.</li><li><strong>Cierra:</strong> cada persona puede decir una palabra, hacer un dibujo o pasar su turno.</li></ol>
<h2>Divertirse también requiere cuidado</h2>
<p>Un juego no sustituye una conversación individual, apoyo profesional ni información confiable. Si una actividad genera incomodidad, se puede detener. Si alguien comparte una experiencia de daño, la prioridad es escuchar, evitar culpabilizar y buscar el apoyo adecuado, sin investigar el relato frente al grupo ni prometer un secreto absoluto.</p>
<p>Podemos terminar con algo sencillo: «Gracias por jugar y por escuchar. Las preguntas pueden continuar». Más que memorizar definiciones, buscamos abrir una relación con el aprendizaje en la que preguntar, equivocarse y volver a intentar tenga espacio.</p>
<hr />
<h3>Para seguir explorando</h3>
<p>UNICEF reúne ideas sobre juego, creatividad y aprendizaje en <a href="https://www.unicef.org/parenting/playbox" target="_blank">The Playbox</a>. Para pensar actividades educativas sobre sexualidad humana desde un enfoque de derechos y adecuación a la edad, consulta las <a href="https://www.unesco.org/en/articles/international-technical-guidance-sexuality-education-evidence-informed-approach" target="_blank">orientaciones técnicas internacionales de UNESCO</a>.</p>$sexkul$,
  cover_image_url = $sexkul$/images/blog-play-branded.png$sexkul$,
  updated_at = now()
where slug = 'el-juego-tambien-ensena';

update public.blog_posts set
  title = $sexkul$Hablar de sexualidad humana con jóvenes$sexkul$,
  excerpt = $sexkul$Ideas prácticas para escuchar, hablar de consentimiento y diversidad, y acompañar preguntas con información confiable.$sexkul$,
  content = $sexkul$<p><strong>Hablar de sexualidad humana con jóvenes no exige tener todas las respuestas.</strong> Exige crear una relación en la que preguntar no provoque vergüenza y en la que una duda reciba atención, información clara y respeto. La conversación puede empezar en casa, en el salón o en una actividad comunitaria, mucho antes de que exista una pregunta urgente.</p>
<p>La sexualidad humana incluye el cuerpo, las emociones, la identidad, los vínculos y la forma en que nos relacionamos. Por eso, acompañar no consiste únicamente en enumerar riesgos: también significa aprender a reconocer límites, construir relaciones respetuosas y encontrar apoyo.</p>
<h2>Primero, escuchar sin convertir la pregunta en una acusación</h2>
<p>Si una persona joven pregunta algo inesperado, podemos respirar antes de contestar. «Gracias por preguntarme» comunica más apertura que «¿por qué quieres saber eso?». Para entender qué necesita, prueba con «¿qué has escuchado sobre el tema?» o «¿qué parte te gustaría comprender mejor?». Escuchar no obliga a aceptar una idea incorrecta; permite corregirla con más contexto.</p>
<p>Evita asumir que una pregunta confirma una experiencia personal. Preguntar por una identidad, una relación o una práctica no nos dice quién es esa persona ni qué ha hecho. Tampoco hace falta pedir detalles íntimos para ofrecer información útil.</p>
<h2>Una conversación adecuada para cada etapa</h2>
<p>La información debe responder a la edad, al desarrollo, al contexto y a las preguntas reales. Podemos explicar una idea con palabras sencillas, comprobar si se entendió y ampliar después. Adecuar el lenguaje no significa mentir ni recurrir a historias que confundan; significa ofrecer claridad sin abrumar.</p>
<p>En un grupo con edades diversas, conviene planificar actividades diferenciadas y ofrecer un canal individual para preguntas. Nadie debería tener que contar experiencias frente a sus pares para acceder a información o apoyo.</p>
<h2>Temas que merecen un lugar en la conversación</h2>
<ul><li><strong>Cuerpo y cambios:</strong> nombrar el cuerpo con respeto y reconocer que el desarrollo no ocurre al mismo ritmo para todo el mundo.</li><li><strong>Consentimiento y límites:</strong> practicar cómo preguntar, escuchar y aceptar una negativa. La presión o la manipulación no equivalen a una decisión libre.</li><li><strong>Vínculos y emociones:</strong> hablar de confianza, comunicación, cuidado y formas de reconocer un trato que hace daño.</li><li><strong>Género y diversidad:</strong> evitar suposiciones sobre identidad u orientación sexual; respetar cómo cada persona se nombra, sin exigir que se defina.</li><li><strong>Salud sexual:</strong> aprender dónde encontrar información y servicios confiables, adecuados a las necesidades de cada persona.</li><li><strong>Privacidad digital:</strong> conversar sobre permisos, imágenes, datos personales y ayuda ante situaciones de acoso.</li></ul>
<h2>Pasar de una idea abstracta a una habilidad</h2>
<p>Decir «hay que respetar» puede resultar demasiado general. Ensayar una frase concreta acerca la conversación a la vida cotidiana: «No quiero compartir esa foto», «¿estás de acuerdo con que lo publique?» o «prefiero que no me abraces». También podemos practicar cómo responder: «Gracias por decírmelo; lo respeto».</p>
<p>En el entorno digital, el permiso importa tanto como en persona. Antes de compartir una imagen o una conversación ajena, hay que pedir autorización. Si algo preocupa, conviene hablar con una persona adulta de confianza y buscar apoyo; nadie merece ser humillado ni culpabilizado por pedir ayuda.</p>
<blockquote><p>«No sé la respuesta todavía, pero podemos buscar una fuente confiable y retomarlo» también es una forma responsable de acompañar.</p></blockquote>
<h2>Cómo revisar la información que encontramos</h2>
<ol><li><strong>Identifica la fuente:</strong> ¿quién publica y qué experiencia o responsabilidad tiene sobre el tema?</li><li><strong>Mira el propósito:</strong> ¿informa, vende algo o intenta provocar una reacción?</li><li><strong>Busca contexto:</strong> ¿explica sus límites y distingue los datos de las opiniones?</li><li><strong>Contrasta:</strong> compara con organismos educativos o de salud y consulta a profesionales cuando haga falta.</li><li><strong>Pregunta de nuevo:</strong> una respuesta útil debería aclarar, no intimidar.</li></ol>
<h2>Un ejemplo para abrir la puerta</h2>
<p>En lugar de empezar con un discurso largo, puedes decir: «Hoy vi una publicación sobre relaciones y me pregunté cómo reconocemos una relación respetuosa. ¿Qué piensas?». Si no quiere conversar, ofrece otra oportunidad: «Está bien. Si después te surge una pregunta, podemos hablar».</p>
<p>También podemos acordar un buzón de preguntas anónimas en un taller. Al responder, conviene hablar en términos generales y evitar especular sobre quién escribió cada pregunta. La privacidad se cuida con acciones, no solo con una promesa al principio.</p>
<h2>Continuidad, no una charla única</h2>
<p>Las conversaciones más útiles se construyen con tiempo. Pregunta qué quedó claro, qué falta y qué formato resulta más cómodo: una lectura, un recurso visual o una conversación individual. Si aparece una situación de violencia, angustia o riesgo, prioriza la seguridad y el acompañamiento adecuado en lugar de intentar resolverla en una actividad grupal.</p>
<p>En Puerto Rico, como en cualquier comunidad, las experiencias familiares, culturales y religiosas pueden ser distintas. Podemos reconocer esas diferencias y mantener un principio compartido: toda persona joven merece información confiable, respeto y oportunidades para pedir ayuda sin miedo a la burla.</p>
<hr />
<h3>Una fuente para continuar</h3>
<p>Las <a href="https://www.unesco.org/en/articles/international-technical-guidance-sexuality-education-evidence-informed-approach" target="_blank">orientaciones técnicas internacionales de UNESCO</a> ofrecen un marco educativo fundamentado en derechos, igualdad y aprendizaje apropiado para cada etapa. Este artículo propone ideas generales para conversar; las necesidades particulares de salud requieren orientación profesional.</p>$sexkul$,
  cover_image_url = $sexkul$/images/blog-education-branded.png$sexkul$,
  updated_at = now()
where slug = 'hablar-sexualidad-jovenes';

commit;
