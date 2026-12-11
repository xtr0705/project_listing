# The Little Blog

A small Next.js blog starter. Run the development server with:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the blog.

## Project structure

```text
app/
  blog/[slug]/page.tsx  Individual post page
  globals.css           Base styles
  layout.tsx            Shared page layout and metadata
  page.tsx              Blog home and post list
components/
  post-card.tsx         Post preview
  site-header.tsx       Site navigation
lib/
  posts.ts              Example post data and lookup helpers
types/
  post.ts               Post type
```

Posts are fetched from JSONPlaceholder in `lib/posts.ts` using native `fetch`.
The API response is cleaned into the application's `Post` type, and each post's
generated `slug` is used in its URL at `/blog/[slug]`.
