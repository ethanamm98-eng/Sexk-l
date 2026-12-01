import PostMeta from "@/components/PostMeta";
import BrandDecoration from "@/components/BrandDecoration";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPosts } from "@/lib/queries";

export const metadata: Metadata = { title: "Blog" };
export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getPosts(100);
  return (
    <main>
      <section className={`
        blog-hero [&.blog-hero_h1_em]:font-medium [&.blog-hero_h1_em]:text-[var(--violet)]
        [&.blog-hero_h1]:text-[clamp(4.3rem,8vw,8rem)] [&.blog-hero_h1]:font-medium
        [&.blog-hero_h1]:tracking-[-.06em] [&.blog-hero_h1]:leading-[1]
        [&.blog-hero]:[padding:clamp(75px,10vw,150px)_clamp(25px,7vw,110px)_55px]
        [&.blog-hero]:[background:linear-gradient(130deg,_#fff9dd,_#fff_55%,_#f8edff)]
        max-[650px]:[&.blog-hero]:[padding:65px_20px_40px] branded-banner !relative !isolate !overflow-hidden
      `}>
        <BrandDecoration variant="banner" />
        <span className={`
          eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
          [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
        `}>Archivo Sexkúl</span>
        <h1 className="max-[650px]:!text-[clamp(2rem,7.5vw,3rem)] max-[650px]:!leading-[1.1] max-[650px]:!break-words">
          Ideas para aprender,
          <br />
          <em>preguntar y conversar.</em>
        </h1>
      </section>
      <section className={`
        section [&.section]:[padding:clamp(70px,9vw,130px)_clamp(20px,6vw,90px)]
        max-[650px]:[&.section]:[padding:65px_18px] blog-list [&.blog-list]:grid [&.blog-list]:gap-[22px]
        [&.blog-list]:pt-[45px] [&.blog-list>a]:grid [&.blog-list>a]:[grid-template-columns:65px_1fr_240px_30px]
        [&.blog-list>a]:items-center [&.blog-list>a]:gap-[30px] [&.blog-list>a]:[border-top:1px_solid_var(--line)]
        [&.blog-list>a]:p-[28px] [&.blog-list>a]:[border:1px_solid_rgba(139,26,200,.16)]
        [&.blog-list>a]:rounded-[22px] [&.blog-list>a]:[background:#fffdfb]
        [&.blog-list>a]:[box-shadow:0_5px_22px_rgba(48,16,68,.035)]
        [&.blog-list>a]:[transition:box-shadow_.25s,_transform_.25s] [&.blog-list_small]:text-[var(--rose)]
        [&.blog-list_small]:text-[.6rem] [&.blog-list_small]:[font-weight:900] [&.blog-list_small]:uppercase
        [&.blog-list_h2]:[margin:8px_0] [&.blog-list_h2]:text-[2.35rem] [&.blog-list_h2]:leading-[1.15]
        [&.blog-list_p]:m-0 [&.blog-list_p]:text-[#74676a] [&.blog-list>a>svg]:w-[21px]
        max-[650px]:[&.blog-list>a]:[grid-template-columns:28px_minmax(0,1fr)_24px]
        max-[650px]:[&.blog-list>a]:p-[20px] max-[650px]:[&.blog-list>a]:gap-[12px]
        max-[650px]:[&.blog-list_h2]:text-[1.8rem] max-[650px]:[&.blog-list_p]:block
        max-[650px]:[&.blog-list_p]:text-[.85rem] [&.blog-list>a:hover]:[box-shadow:0_12px_32px_rgba(48,16,68,.08)]
        [&.blog-list>a:hover]:[transform:translateY(-3px)]
        max-[1100px]:[&.blog-list>a]:[grid-template-columns:40px_1fr_180px_24px]
        max-[1100px]:[&.blog-list>a]:gap-[20px] max-[650px]:[&.blog-list_.list-image]:[grid-column:2_/_4]
        max-[650px]:[&.blog-list_.list-image]:[grid-row:2] !relative !z-0 !bg-[#fffdf9]
      `}>
        {posts.map((post, index) =>
          <Link href={`/blog/${post.slug}`} key={post.id}>
            <span className={`
              post-number [&.post-number]:font-serif [&.post-number]:text-[1.1rem]
            `}>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <PostMeta post={post} />
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
            </div>
            <div className={`
              list-image [&.list-image]:h-[140px] [&.list-image]:overflow-hidden [&.list-image]:rounded-[14px]
              [&.list-image_img]:w-full [&.list-image_img]:h-full [&.list-image_img]:object-cover
              max-[650px]:[&.list-image]:[grid-column:2/4] max-[650px]:[&.list-image]:[grid-row:2]
              max-[650px]:[&.list-image]:h-[180px]
            `}>
              <img className="!object-contain !bg-[#fffdf9]" src={post.cover_image_url || "/images/sex-education-tools.jpg"} alt="" />
            </div>
            <ArrowUpRight />
          </Link>
        )}
      </section>
    </main>
  );
}
