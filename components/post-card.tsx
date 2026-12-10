import Link from "next/link";
import type { Post } from "@/types/post";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article>
      <Link className="post-card" href={`/blog/${post.slug}`}>
        <p className="post-category">{post.category}</p>
        <h3>{post.title}</h3>
        <p>{post.summary}</p>
        <span className="post-meta">
          <time dateTime={post.date}>
            {new Date(`${post.date}T12:00:00`).toLocaleDateString("en", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime} min read</span>
        </span>
      </Link>
    </article>
  );
}
