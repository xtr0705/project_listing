import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="page-shell">
      <article className="article">
        <Link className="back-link" href="/">
          &larr; All posts
        </Link>
        <p className="post-category">{post.category}</p>
        <h1 className="article-title">{post.title}</h1>
        <p className="article-summary">{post.summary}</p>
        <div className="post-meta">
          <time dateTime={post.date}>
            {new Date(`${post.date}T12:00:00`).toLocaleDateString("en", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime} min read</span>
        </div>
        <div className="article-body">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
