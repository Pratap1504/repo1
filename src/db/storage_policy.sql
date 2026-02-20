-- Create a new storage bucket for service images
insert into storage.buckets (id, name, public)
values ('service-images', 'service-images', true);

-- Policy to allow public read access
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'service-images' );

-- Policy to allow authenticated uploads
create policy "Authenticated Uploads"
  on storage.objects for insert
  with check ( bucket_id = 'service-images' and auth.role() = 'authenticated' );

-- Policy to allow authenticated updates
create policy "Authenticated Updates"
  on storage.objects for update
  using ( bucket_id = 'service-images' and auth.role() = 'authenticated' );

-- Policy to allow authenticated deletes
create policy "Authenticated Deletes"
  on storage.objects for delete
  using ( bucket_id = 'service-images' and auth.role() = 'authenticated' );
