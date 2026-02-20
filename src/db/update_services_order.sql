-- Add order_index and external_link columns to services table
alter table public.services 
add column if not exists order_index int default 0,
add column if not exists external_link text;

-- Delete existing default cards to refresh them with correct order/links
-- This avoids the "no unique constraint" error for ON CONFLICT
delete from public.services where title in ('CELEBRATION PACKAGES', 'Plan With AI');

-- Insert fresh default cards
-- Replace these placeholder image URLs with actual ones if available
insert into public.services (title, description, image_url, order_index, external_link)
values 
('CELEBRATION PACKAGES', 'Explore Celebration Packages', 'https://images.unsplash.com/photo-1519222970733-f546218fa6d7?auto=format&fit=crop&q=80&w=600', -20, '/celebration-packages'),
('Plan With AI', 'Auto-plan your perfect event', 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600', -10, null);
