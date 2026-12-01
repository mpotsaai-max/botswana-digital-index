-- BDI database, part 5: public read access and the starting directory

-- Let the website's public key use the schema; row-level security still decides what it may see
grant usage on schema public to anon, authenticated;

grant select on
  public.industries, public.businesses, public.business_branches,
  public.business_aliases, public.sources, public.methodology_versions,
  public.reputation_scores, public.score_components,
  public.sentiment_results, public.complaint_topics
to anon;

grant select, insert, update, delete on all tables in schema public to authenticated;

-- Starting directory of established businesses.
-- Websites are filled in only where verified on the official site; others are left blank.
insert into public.businesses
  (name, slug, business_type, industry_id, country, city, website, directory_status, discovery_source)
select
  v.name, v.slug, 'company', i.id, 'Botswana', v.city, v.website, 'published', v.source
from (values
  ('First National Bank of Botswana', 'first-national-bank-botswana', 'banking-financial-services', 'Gaborone', 'https://www.fnbbotswana.co.bw', 'Official company website'),
  ('Absa Bank Botswana', 'absa-bank-botswana', 'banking-financial-services', 'Gaborone', 'https://www.absa.co.bw', 'Official company website'),
  ('Stanbic Bank Botswana', 'stanbic-bank-botswana', 'banking-financial-services', null, null, 'Starting list; details to be verified'),
  ('Standard Chartered Bank Botswana', 'standard-chartered-bank-botswana', 'banking-financial-services', null, null, 'Starting list; details to be verified'),
  ('Bank Gaborone', 'bank-gaborone', 'banking-financial-services', null, null, 'Starting list; details to be verified'),
  ('Mascom Wireless Botswana', 'mascom-wireless-botswana', 'telecommunications', null, null, 'Starting list; details to be verified'),
  ('Orange Botswana', 'orange-botswana', 'telecommunications', null, null, 'Starting list; details to be verified'),
  ('Botswana Telecommunications Corporation (BTC)', 'botswana-telecommunications-corporation', 'telecommunications', null, null, 'Starting list; details to be verified'),
  ('Choppies Enterprises', 'choppies-enterprises', 'supermarkets-retail', null, null, 'Starting list; details to be verified'),
  ('Sefalana', 'sefalana', 'supermarkets-retail', null, null, 'Starting list; details to be verified'),
  ('Shoprite Botswana', 'shoprite-botswana', 'supermarkets-retail', null, null, 'Starting list; details to be verified'),
  ('Engen Botswana', 'engen-botswana', 'fuel-retail-energy', null, null, 'Starting list; details to be verified'),
  ('Puma Energy Botswana', 'puma-energy-botswana', 'fuel-retail-energy', null, null, 'Starting list; details to be verified'),
  ('Old Mutual Botswana', 'old-mutual-botswana', 'insurance', null, null, 'Starting list; details to be verified'),
  ('Botswana Life Insurance Limited', 'botswana-life-insurance', 'insurance', null, null, 'Starting list; details to be verified')
) as v(name, slug, industry_slug, city, website, source)
join public.industries i on i.slug = v.industry_slug
on conflict (slug) do nothing;