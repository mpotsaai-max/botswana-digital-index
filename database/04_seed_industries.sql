-- BDI database, part 4: launch industry list (from the BDI business plan)
insert into public.industries (name, slug) values
  ('Banking and financial services', 'banking-financial-services'),
  ('Telecommunications', 'telecommunications'),
  ('Fuel retail and energy', 'fuel-retail-energy'),
  ('Supermarkets and retail chains', 'supermarkets-retail'),
  ('Hotels, lodges and hospitality', 'hospitality'),
  ('Restaurants and food businesses', 'restaurants-food'),
  ('Vehicle dealerships and automotive services', 'automotive'),
  ('Insurance', 'insurance'),
  ('Healthcare providers', 'healthcare'),
  ('Internet service providers', 'internet-providers'),
  ('Property and construction', 'property-construction'),
  ('Education and training providers', 'education-training')
on conflict (slug) do nothing;