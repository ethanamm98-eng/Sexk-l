# Updated blog artwork

The supplied Spanish classroom comic replaces `public/images/blog-education-branded.png` for “Hablar de sexualidad humana con jóvenes”. The supplied crayons and learning cards illustration replaces `public/images/blog-play-branded.png` for “El juego también enseña”.

The existing image paths are preserved. If the database still points to older image paths, run `supabase/blog_cover_images.sql` once. This only updates the two existing cover fields; future uploads remain editable.

## Image uploads

The entire image selection area is clickable. JPG, PNG, WebP and GIF are accepted up to 20 MB; still images above the storage limit are resized and converted to WebP before upload. GIFs retain their animation and must stay below 5 MB.

Run `supabase/image_storage_migration.sql` if the `site-images` bucket or administrator upload policies have not been configured. Sign in with an admin account to upload. Supabase credentials and an authenticated environment are required to verify live uploads.
