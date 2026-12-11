import type { Post } from "@/types/post";

type ApiPost = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

function cleanPost(post: ApiPost): Post {
  console.log(post)
  const content = post.body
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return {
    slug: `post-${post.id}`,
    title: post.title,
    summary:
      content[0].length > 140
        ? `${content[0].slice(0, 137)}...`
        : content[0],
    category: `Author ${post.userId}`,
    date: "2026-12-10",
    readingTime: Math.max(
      1,
      Math.ceil(post.body.split(/\s+/).filter(Boolean).length / 100),
    ),
    content,
  };
}

export async function getPosts(): Promise<Post[]> {
  const apiResponse = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=20",
  );

  if (!apiResponse.ok) {
    throw new Error(`Failed to fetch posts: ${apiResponse.status}`);
  }

  const response = (await apiResponse.json()) as ApiPost[];
  console.log(response);
  return response.map(cleanPost);
}

export async function getPostBySlug(
  slug: string,
): Promise<Post | undefined> {
  const id = Number(slug.replace("post-", ""));

  if (!Number.isInteger(id) || id < 1) {
    return undefined;
  }

  const apiResponse = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  );

  if (apiResponse.status === 404) {
    return undefined;
  }

  if (!apiResponse.ok) {
    throw new Error(`Failed to fetch post: ${apiResponse.status}`);
  }

  const response = (await apiResponse.json()) as ApiPost;
  return cleanPost(response);
}
