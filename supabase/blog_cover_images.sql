-- Replace only the covers of these two existing articles.
begin;
update public.blog_posts set cover_image_url = '/images/blog-education-branded.png'
where slug = 'hablar-sexualidad-jovenes' or lower(title) in ('hablar de sexualidad humana con jóvenes', 'hablar de sexualidad con jóvenes');
update public.blog_posts set cover_image_url = '/images/blog-play-branded.png'
where slug = 'el-juego-tambien-ensena' or lower(title) = 'el juego también enseña';
commit;
