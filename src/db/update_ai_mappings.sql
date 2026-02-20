-- Add tags to packages for event type filtering
alter table public.packages 
add column if not exists tags text[] default '{}';

-- Add ai_category to services to map them to wizard options
alter table public.services 
add column if not exists ai_category text;

-- Update existing services with ai_categories for mapping
update public.services set ai_category = 'Decoration' where title ilike '%decoration%';
update public.services set ai_category = 'Catering' where title ilike '%catering%';
update public.services set ai_category = 'Entertainment' where title ilike '%entertainment%' or title ilike '%artist%';
update public.services set ai_category = 'Cake' where title ilike '%cake%';
update public.services set ai_category = 'Tent House' where title ilike '%tent%';
update public.services set ai_category = 'Audio & Visual' where title ilike '%audio%' or title ilike '%visual%' or title ilike '%dj%';

-- Update existing packages with some sample tags for testing
update public.packages set tags = array['Kids Birthday'] where name ilike '%birthday%';
update public.packages set tags = array['Classic Wedding Package'] where name ilike '%wedding%';
