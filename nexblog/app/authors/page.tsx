import { authors, getBlogsByAuthor } from "../../lib/data";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function AuthorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-20 animate-fade-in-up">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-white mb-4">Meet the Authors</h1>
          <p className="text-gray-400 text-lg">The brilliant minds behind NexBlog</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {authors.map((author) => {
            const authorBlogs = getBlogsByAuthor(author.uid);
            return (
              <Link href={`/authors/${author.uid}`} key={author.uid}>
                <div className="group relative bg-[#090b14] border border-white/10 rounded-2xl p-8 flex gap-6 items-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-accent to-blue-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                  <div className="relative shrink-0 w-20 h-20 rounded-full overflow-hidden border-2 border-white/10">
                    <img src={author.profile_image?.url} alt={author.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="relative">
                    <h2 className="text-xl font-bold text-white group-hover:text-accent transition-colors">{author.name}</h2>
                    <p className="text-gray-500 text-sm mt-1">{authorBlogs.length} article{authorBlogs.length !== 1 ? "s" : ""}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
