import type { BlogPost } from "@/lib/types";

export function postDate(post: Pick<BlogPost, "post_date" | "published_at" | "created_at">) {
  const value = post.post_date || post.published_at || post.created_at;
  if (!value) return "Fecha por anunciar";
  const date = new Date(value.length === 10 ? `${value}T12:00:00Z` : value);
  return Number.isNaN(date.getTime()) ? "Fecha por anunciar" : date.toLocaleDateString("es-PR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default function PostMeta({ post }: { post: Pick<BlogPost, "author_name" | "post_date" | "published_at" | "created_at"> }) {
  return <div className={`
    post-meta [&.post-meta]:flex [&.post-meta]:flex-wrap [&.post-meta]:items-center [&.post-meta]:gap-[10px_18px]
    [&.post-meta]:[margin:16px_0] [&.post-meta_.post-author]:inline-flex
    [&.post-meta_.post-author]:[align-items:baseline] [&.post-meta_.post-author]:gap-[6px]
    [&.post-meta_.post-author]:text-[var(--violet)] [&.post-meta_.post-author]:font-serif
    [&.post-meta_.post-author]:text-[1.05rem] [&.post-meta_.meta-label]:italic
    [&.post-meta_.meta-label]:font-normal [&.post-meta_time]:[padding:7px_12px]
    [&.post-meta_time]:[border:1px_solid_#8b1ac829] [&.post-meta_time]:rounded-[20px]
    [&.post-meta_time]:[background:#ffffffa6] [&.post-meta_time]:text-[#66516f] [&.post-meta_time]:text-[.72rem]
    [&.post-meta_time]:font-semibold [&.post-meta_time]:tracking-[.03em] max-[600px]:[&.post-meta]:gap-[8px]
  `}><span className="post-author"><span className="meta-label !text-base sm:!text-lg">Por</span> <strong>{post.author_name?.trim() || "Sexkúl MR"}</strong></span><time className="!font-readable !text-sm !font-normal" dateTime={post.post_date || post.published_at || post.created_at || undefined}>{postDate(post)}</time></div>;
}
