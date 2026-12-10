import type { Post } from "@/types/post";

const posts: Post[] = [
  {
    slug: "beginning-again",
    title: "Beginning again, one small step at a time",
    summary:
      "A few thoughts on starting something new without needing to have it all figured out.",
    category: "Learning",
    date: "2026-12-10",
    readingTime: 3,
    content: [
      "Starting something new can feel like standing at the bottom of a very tall staircase. It helps to remember that you only need to take the next step, not see the whole way up.",
      "This blog is a place to collect small discoveries as they happen. Some ideas will be polished; others will be works in progress. Both belong here.",
      "So here is the first step: begin, stay curious, and keep going.",
    ],
  },
  {
    slug: "make-time-to-make",
    title: "Making time to make things",
    summary:
      "Why a little regular practice can be more useful than waiting for the perfect free afternoon.",
    category: "Creativity",
    date: "2026-12-08",
    readingTime: 4,
    content: [
      "Creative work does not always need a grand plan or a wide-open calendar. Often, a short stretch of focused time is enough to get moving.",
      "A small habit makes it easier to return to an idea. Over time, those returns add up to something you could not have made in one sitting.",
      "Choose a manageable amount of time, protect it, and let the work be imperfect while it grows.",
    ],
  },
  {
    slug: "keep-a-curious-notebook",
    title: "Keep a curious notebook",
    summary:
      "A simple way to hold onto questions, observations, and ideas you might want to follow later.",
    category: "Notes",
    date: "2026-12-05",
    readingTime: 2,
    content: [
      "A notebook can be a home for questions that do not need immediate answers. Write down what surprised you, what you noticed, or what you would like to understand better.",
      "There is no required format. A sentence, a sketch, or a list of links can be enough to find your way back to an idea.",
      "The point is not to keep perfect notes. It is to make curiosity easier to revisit.",
    ],
  },
];

export function getPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}
