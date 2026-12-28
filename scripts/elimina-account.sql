-- Pocket Hero: «Elimina account». Da eseguire una volta in Supabase > SQL Editor.
-- La funzione cancella solo i dati e l'account di chi la chiama (auth.uid()).
create or replace function public.elimina_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Accesso richiesto';
  end if;
  delete from public.schede where user_id = auth.uid();
  delete from public.user_armory where user_id = auth.uid() and is_default = false; -- le armature comuni restano a tutti
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.elimina_account() from public, anon;
grant execute on function public.elimina_account() to authenticated;
