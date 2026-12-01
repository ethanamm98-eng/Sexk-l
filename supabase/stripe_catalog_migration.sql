-- Run once if you already installed the original schema.
-- Stripe is now the product catalog; Supabase keeps durable order history.
alter table public.order_items add column if not exists stripe_product_id text;
alter table public.order_items add column if not exists stripe_price_id text;
alter table public.order_items drop constraint if exists order_items_order_id_product_id_key;
create unique index if not exists order_items_order_stripe_product_key on public.order_items(order_id, stripe_product_id);

create or replace function public.fulfill_stripe_order(p_user_id uuid,p_checkout_session_id text,p_payment_intent_id text,p_total_cents integer,p_currency text,p_shipping_name text,p_shipping_address jsonb,p_items jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_order_id uuid; v_item jsonb; v_quantity integer;
begin
  select id into v_order_id from public.orders where stripe_checkout_session_id=p_checkout_session_id;
  if v_order_id is not null then return v_order_id; end if;
  insert into public.orders(user_id,stripe_checkout_session_id,stripe_payment_intent_id,status,total_cents,currency,shipping_name,shipping_address)
  values(p_user_id,p_checkout_session_id,p_payment_intent_id,'paid',p_total_cents,p_currency,p_shipping_name,p_shipping_address) returning id into v_order_id;
  for v_item in select * from jsonb_array_elements(p_items) loop
    v_quantity:=greatest(1,least(10,(v_item->>'quantity')::integer));
    insert into public.order_items(order_id,product_id,stripe_product_id,stripe_price_id,product_name,quantity,unit_price_cents)
    values(v_order_id,null,v_item->>'product_id',v_item->>'price_id',v_item->>'product_name',v_quantity,(v_item->>'unit_price_cents')::integer);
  end loop;
  return v_order_id;
end; $$;
revoke all on function public.fulfill_stripe_order(uuid,text,text,integer,text,text,jsonb,jsonb) from public,anon,authenticated;
grant execute on function public.fulfill_stripe_order(uuid,text,text,integer,text,text,jsonb,jsonb) to service_role;
