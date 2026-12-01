import { ImagePlus } from "lucide-react";
import type { BlogPost } from "@/lib/types";
import { contentHtml } from "@/lib/rich-text";
import PostMeta from "./PostMeta";
import BrandDecoration from "./BrandDecoration";

export default function BlogArticle({ post, preview = false }: { post: BlogPost; preview?: boolean }) {
  return (
    <article className={`
      blog-article [&.blog-article_.article-body]:w-full [&.blog-article_.article-body]:max-w-none
      [&.blog-article_.article-body]:[margin:45px_0_0] [&.blog-article_.article-body]:[overflow-wrap:anywhere]
      max-[650px]:!p-0 !mx-auto !w-full !max-w-[1050px] overflow-hidden rounded-3xl border border-[#eadfed]
      bg-white shadow-sm
    `}>
      <header className={`
        article-hero [&.article-hero_.article-brand-logo]:block [&.article-hero_.article-brand-logo]:w-[100px]
        [&.article-hero_.article-brand-logo]:h-[100px] [&.article-hero_.article-brand-logo]:object-contain
        [&.article-hero_.article-brand-logo]:mb-[22px] [&.article-hero_.article-brand-logo]:p-[10px]
        [&.article-hero_.article-brand-logo]:rounded-[22px]
        [&.article-hero_.article-brand-logo]:[background:#ffffffc9]
        [&.article-hero_.article-brand-logo]:[box-shadow:0_8px_28px_#8b1ac810]
        [&.article-hero_.article-brand-logo]:ml-auto [&.article-hero_.article-brand-logo]:mr-auto branded-banner
        !px-[clamp(24px,6vw,70px)] !py-12 !text-center
        !bg-[radial-gradient(ellipse_at_top_right,#ffeaf6,transparent_60%),linear-gradient(130deg,#fff9e9,#fcf6ff)]
        [&_.brand-decoration]:!opacity-30 [&_.post-meta]:!justify-center
      `}>
        <BrandDecoration variant="banner" />
        <img className="article-brand-logo !h-20 !w-20 !mb-5" src="/images/sexkul-brand-logo.svg" alt="Sexkúl MR" />
        <span className={`
          eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
          [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
        `}>Educación sobre sexualidad humana</span>
        <h1 className="!mb-6 !text-[clamp(2.2rem,4.5vw,4.6rem)] !leading-[1.08] !tracking-tight">{post.title || "Título del artículo"}</h1>
        <PostMeta post={post} />
        <p className="!mb-0 !font-readable !text-[clamp(1rem,1.6vw,1.2rem)] !font-normal !leading-relaxed">{post.excerpt || "Aquí aparecerá el resumen de tu artículo."}</p>
      </header>
      {post.cover_image_url ? (
        <img className={`
          article-cover [&.article-cover]:w-full [&.article-cover]:max-h-[620px] [&.article-cover]:object-cover
          [&.article-cover]:rounded-[16px] !block !w-full !h-auto !max-h-none !rounded-none !object-contain
        `} src={post.cover_image_url} alt={post.title || "Portada del artículo"} />
      ) : preview ? (
        <div className="!m-6 !flex !flex-col !items-center !gap-3 !rounded-2xl !border !border-dashed !border-[#ddd0e2] !bg-[#fcfafc] !px-6 !py-10 !text-center">
          <ImagePlus className="!h-8 !w-8 !text-[#8b1ac8]/50" aria-hidden="true" />
          <p className="!m-0 !font-readable !text-base !font-normal !text-[#705b78]">Añade una imagen de portada desde el editor.</p>
        </div>
      ) : null}
      <div className={`
        article-body [&.article-body]:max-w-[700px] [&.article-body]:[margin:60px_auto] [&.article-body_p]:font-serif
        [&.article-body_p]:text-[1.25rem] [&.article-body_p]:leading-[1.75] [&.article-body_h2]:text-[2rem]
        [&.article-body_h2]:leading-[1.2] [&.article-body_h2]:[margin:1.4em_0_.6em] [&.article-body_h3]:text-[1.6rem]
        [&.article-body_h3]:[margin:1.3em_0_.6em] [&.article-body_blockquote]:[margin:24px_0]
        [&.article-body_blockquote]:[padding:12px_24px]
        [&.article-body_blockquote]:[border-left:4px_solid_var(--pink)]
        [&.article-body_blockquote]:[background:#faf3ff] [&.article-body_blockquote]:italic
        [&.article-body_img]:block [&.article-body_img]:max-w-[100%] [&.article-body_img]:h-auto
        [&.article-body_img]:rounded-[16px] [&.article-body_img]:[margin:24px_auto]
        [&.article-body_a]:text-[var(--violet)] [&.article-body_a]:underline
        [&.article-body_a]:[text-underline-offset:4px] [&.article-body_ul]:pl-[1.7em]
        [&.article-body_ul]:leading-[1.8] [&.article-body_ol]:pl-[1.7em] [&.article-body_ol]:leading-[1.8]
        [&.article-body_pre]:[white-space:pre-wrap] [&.article-body_pre]:[overflow-wrap:anywhere]
        [&.article-body_pre]:p-[16px] [&.article-body_pre]:[background:#f5f0f7] [&.article-body_pre]:rounded-[12px]
        rich-content-readonly [&.rich-content-readonly]:[cursor:auto] [&.rich-content-readonly:focus]:[outline:none]
        !m-0 !p-[clamp(24px,5vw,60px)] max-[650px]:!px-4 max-[650px]:!py-6 !font-readable !font-normal !text-lg
        !leading-[1.85] [&_p]:!font-readable [&_p]:!text-lg [&_p]:!font-normal [&_p]:!leading-[1.85]
        [&_li]:!leading-[1.85] [&_h1]:!text-4xl [&_h2]:!text-3xl [&_h3]:!text-2xl [&_blockquote]:!rounded-r-2xl
        [&_a]:!break-words [&_img]:!rounded-2xl [&_hr]:!my-8 [&_hr]:!border-[#eadfed] [&_table]:!w-full
        [&_td]:!border [&_td]:!border-[#eadfed] [&_td]:!p-3 [&_th]:!border [&_th]:!border-[#eadfed] [&_th]:!p-3
      `} contentEditable={false} dangerouslySetInnerHTML={{ __html: contentHtml(post.content || "Tu contenido aparecerá aquí.") }} />
    </article>
  );
}
