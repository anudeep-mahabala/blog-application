import blogPost from "@/app/_lib/data.json";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function BlogDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = blogPost.blogs.find((blog) => blog.slug === slug);

  if (!blog) {
    notFound();
  }
  return (
    <div className="max-w-6xl mx-auto flex justify-center items-center">
      <div className="flex flex-col gap-4">
        <Image
          src={`/${blog.cover_image.url}`}
          alt={blog.cover_image.alt}
          width={blog.cover_image.width}
          height={blog.cover_image.height}
        />
        <span className="text-sm flex gap-3 text-gray-400">
          <p>{blog.author.name}</p>
          <p>{blog.published_at}</p>
        </span>
        <h1 className="text-lg font-bold w-full">{blog.title}</h1>
        <p className="text-slate-500">{blog.excerpt}</p>
        <div className="flex gap-3 flex-wrap">
          {blog.tags.map((tag) => (
            <div
              className="border border-purple-500 bg-white text-black rounded-xl text-xs px-3 py-1 shrink-0 whitespace-nowrap"
              key={tag}
            >
              {tag}
            </div>
          ))}
        </div>
        <p>{blog.content}</p>
      </div>
    </div>
  );
}
