export const blogs = [
  {
    uid: "blog1",
    title: "Getting Started with Next.js",
    url: "getting-started-with-nextjs",
    published_date: "2024-01-15",
    featured_image: {
      url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    },
    content: `
      <p>Next.js is a powerful React framework that makes building web applications easy and fun. In this post, we explore the basics of Next.js and how to get started with your first project.</p>
      <p>Next.js provides features like server-side rendering, static site generation, and API routes out of the box. This makes it an excellent choice for building modern web applications.</p>
      <h2>Why Next.js?</h2>
      <p>Next.js simplifies the development process by providing a structured way to build React applications. It handles routing, bundling, and optimization automatically so you can focus on building features.</p>
      <h2>Key Features</h2>
      <p>Some of the most loved features include file-based routing, image optimization, font optimization, and seamless deployment to Vercel. These tools help you ship faster and with more confidence.</p>
    `,
    author_uid: "author1",
  },
  {
    uid: "blog2",
    title: "Mastering Tailwind CSS",
    url: "mastering-tailwind-css",
    published_date: "2024-02-20",
    featured_image: {
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    },
    content: `
      <p>Tailwind CSS is a utility-first CSS framework that lets you build beautiful designs without leaving your HTML. It provides low-level utility classes that let you build completely custom designs.</p>
      <p>Unlike traditional CSS frameworks, Tailwind does not come with pre-designed components. Instead, it gives you the building blocks to create your own unique designs.</p>
      <h2>Getting Started</h2>
      <p>To get started with Tailwind, simply install it via npm and configure your project. The setup process is straightforward and well-documented.</p>
      <h2>Utility-First Approach</h2>
      <p>The utility-first approach means you style elements by combining small, single-purpose classes. This leads to faster development and more consistent designs across your project.</p>
    `,
    author_uid: "author2",
  },
  {
    uid: "blog3",
    title: "TypeScript Best Practices",
    url: "typescript-best-practices",
    published_date: "2024-03-10",
    featured_image: {
      url: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
    },
    content: `
      <p>TypeScript has become the standard for large-scale JavaScript applications. It adds static typing to JavaScript, which helps catch errors early and makes code more maintainable.</p>
      <p>In this post, we explore some best practices for writing clean, maintainable TypeScript code that scales well with your team and project size.</p>
      <h2>Use Strict Mode</h2>
      <p>Always enable strict mode in your TypeScript configuration. This catches common mistakes and enforces better coding practices across your entire codebase.</p>
      <h2>Type Everything Explicitly</h2>
      <p>While TypeScript can infer many types, being explicit about your types makes code easier to read and understand for other developers joining your project.</p>
    `,
    author_uid: "author1",
  },
];

export const authors = [
  {
    uid: "author1",
    name: "Alice Johnson",
    bio: "<p>Alice is a senior frontend developer with 8 years of experience building modern web applications. She specializes in React, Next.js, and TypeScript.</p>",
    profile_image: {
      url: "https://ui-avatars.com/api/?name=Alice+Johnson&background=6366f1&color=fff&size=200",
    },
  },
  {
    uid: "author2",
    name: "Bob Smith",
    bio: "<p>Bob is a full-stack developer and open source enthusiast. He loves writing about CSS, design systems, and developer tooling.</p>",
    profile_image: {
      url: "https://ui-avatars.com/api/?name=Bob+Smith&background=3b82f6&color=fff&size=200",
    },
  },
];

export function getBlogByUrl(url: string) {
  return blogs.find((b) => b.url === url || b.url === `/${url}`) ?? null;
}

export function getAuthorById(uid: string) {
  return authors.find((a) => a.uid === uid) ?? null;
}

export function getBlogsByAuthor(uid: string) {
  return blogs.filter((b) => b.author_uid === uid);
}

export function getAuthorForBlog(author_uid: string) {
  return authors.find((a) => a.uid === author_uid) ?? null;
}
