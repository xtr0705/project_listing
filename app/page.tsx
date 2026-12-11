import PostCard from "@/components/post-card";
import { getPosts } from "@/lib/posts";

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="page-shell">
      <section className="intro">
        <p className="eyebrow">A small corner of the internet</p>
        <h1>Ideas worth sharing.</h1>
        <p className="intro-copy">
          Notes on learning, making things, and finding a little inspiration
          along the way.
        </p>
      </section>

      <section aria-labelledby="latest-posts" className="posts-section">
        <div className="section-heading">
          <h2 id="latest-posts">Latest posts</h2>
          <span>{posts.length} articles</span>
        </div>
        <div className="post-list">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}
