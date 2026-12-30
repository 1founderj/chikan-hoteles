create policy "Published hotel photos can be read" on storage.objects for select to anon,authenticated using (bucket_id='photos' and exists(select 1 from public.photos p where p.storage_path=name));
create policy "Admin uploads hotel photos" on storage.objects for insert to authenticated with check(bucket_id='photos' and (select public.is_admin()));
create policy "Admin deletes hotel photos" on storage.objects for delete to authenticated using(bucket_id='photos' and (select public.is_admin()));
