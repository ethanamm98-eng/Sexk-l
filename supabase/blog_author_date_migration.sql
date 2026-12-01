-- Run once in the Supabase SQL Editor before using the enhanced blog editor.
alter table public.blog_posts add column if not exists author_name text not null default 'Sexkúl MR';
alter table public.blog_posts add column if not exists post_date date;
update public.blog_posts set post_date = coalesce(published_at, created_at, now())::date where post_date is null;
alter table public.blog_posts alter column post_date set default current_date;
alter table public.blog_posts alter column post_date set not null;
