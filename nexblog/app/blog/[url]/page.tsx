import { getBlogByUrl, getAuthorForBlog } from "../../../lib/data";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default async function BlogPage({ params }: { params: Promise<{ url: string }> }) {
  const { url } = await params;
  const blog = getBlogByUrl(url);

  if (!blog) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="p-20 text-center">
          <p className="text-red-400 text-xl font-medium">Blog not found.</p>
        </div>
      </div>
    );
  }

  const author = getAuthorForBlog(blog.author_uid);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-16 animate-fade-in-up">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tight text-white">
            {blog.title}
          </h1>
          <div className="flex items-center justify-center gap-4 text-gray-400">
            {author ? (
              <Link href={`/authors/${author.uid}`} className="hover:text-white transition-colors duration-200">
                By <span className="font-semibold text-accent">{author.name}</span>
              </Link>
            ) : (
              <span>By Unknown</span>
            )}
            {blog.published_date && (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                <span>{new Date(blog.published_date).toLocaleDateString()}</span>
              </>
            )}
          </div>
        </div>

        {blog.featured_image?.url && (
          <div className="mb-14 overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <img
              src={blog.featured_image.url}
              alt={blog.title}
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>
        )}

        <div
          className="prose prose-invert prose-lg max-w-none leading-relaxed
                     prose-a:text-accent prose-headings:text-white prose-img:rounded-xl"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </main>
    </div>
  );
}
