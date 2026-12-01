-- Run once in the Supabase SQL Editor before using the updated checkout/history.
begin;
alter table public.orders alter column user_id drop not null;
alter table public.orders add column if not exists confirmation_sent_at timestamptz;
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
commit;
