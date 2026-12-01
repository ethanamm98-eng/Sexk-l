import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BlogArticle from "@/components/BlogArticle";
import { getPost, getPosts } from "@/lib/queries";
import { elegantLinkHover } from "@/lib/styles/controls";

export const dynamic = "force-dynamic";

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) notFound();
  const related = posts.filter(item => item.slug !== post.slug);

  return (
    <main className={`
      article-page [&.article-page]:[padding:70px_clamp(22px,8vw,130px)_130px]
      [&.article-page_article]:max-w-[1050px] [&.article-page_article]:m-auto
      [&.article-page_article]:[border:1px_solid_rgba(139,26,200,.15)] [&.article-page_article]:rounded-[24px]
      [&.article-page_article]:[padding:clamp(22px,_5vw,_65px)]
      [&.article-page_article]:[background:linear-gradient(145deg,_#fff_55%,_#fbf3ff_90%,_#fff8dc)]
      [&.article-page_header]:text-center [&.article-page_h1]:text-[clamp(3.5rem,7vw,7.5rem)]
      [&.article-page_h1]:font-medium [&.article-page_h1]:leading-[.86] [&.article-page_header_p]:max-w-[720px]
      [&.article-page_header_p]:[margin:0_auto_50px] [&.article-page_header_p]:font-serif
      [&.article-page_header_p]:text-[1.4rem] max-[650px]:[&.article-page]:[padding:45px_20px_80px]
      max-[650px]:[&.article-page_h1]:text-[3.8rem] max-[650px]:[&.article-page_article]:[padding:24px_18px]
      max-[650px]:!px-3 !pt-6 sm:!pt-8
    `}>
      <Link className={`back-link
[&.back-link]:flex [&.back-link]:items-center [&.back-link]:gap-[8px] [&.back-link]:mb-[70px] [&.back-link]:text-[.72rem] [&.back-link]:[font-weight:900] [&.back-link_svg]:w-[17px] !mb-5 !inline-flex !items-center !gap-3 !px-4 !py-3 !text-lg sm:!text-xl ${elegantLinkHover}`} href="/blog">
        <ArrowLeft aria-hidden="true" />Volver al blog
      </Link>
      <BlogArticle post={post} />
      {related.length > 0 && (
        <section aria-labelledby="more-posts" className="!mx-auto !mt-16 !max-w-[1050px] !border-t !border-[#e9d6ef] !pb-12 !pt-12 sm:!mt-20">
          <span className={`
            eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
            [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
          `}>Sigue la curiosidad</span>
          <h2 id="more-posts" className="!mb-8 !text-[clamp(2rem,4vw,3rem)] !text-[#6a267d]">Más temas para explorar.</h2>
          <div className="!grid !gap-6 sm:!grid-cols-3">
            {related.map(item => (
              <Link key={item.id} href={`/blog/${item.slug}`} aria-label={`Leer: ${item.title}`} className="group !relative !block !aspect-[16/10] !overflow-hidden !rounded-2xl !border !border-[#eadfed] !bg-[#fffafc] !shadow-sm focus-visible:!outline focus-visible:!outline-2 focus-visible:!outline-offset-4 focus-visible:!outline-[#ed168c]">
                <img src={item.cover_image_url || "/images/sex-education-tools.jpg"} alt="" loading="lazy" className="!h-full !w-full !object-cover motion-safe:!transition-transform motion-safe:!duration-500 group-hover:!scale-105 group-focus-visible:!scale-105" />
                <span className="!absolute !inset-0 !flex !items-end !bg-gradient-to-t !from-[#310b22]/90 !via-[#310b22]/30 !to-transparent !p-6 !opacity-0 !transition-opacity !duration-300 group-hover:!opacity-100 group-focus-visible:!opacity-100 [@media(hover:none)]:!opacity-100 motion-reduce:!transition-none">
                  <span className="!font-sans !text-2xl !leading-snug !text-white sm:!text-3xl">{item.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
