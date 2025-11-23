insert into orders (name, drink, hot, size) values
  ('Frank', 'Decaf Peppermint Latte', true, 'medium'),
  ('Matt', 'Cold Brew', false, 'large'),
  ('Tommy', 'Water', false, 'medium'),
  ('Tommy', 'Cortado', true, null);

create policy "public can read orders"
on public.orders
for select to anon
using (true);
