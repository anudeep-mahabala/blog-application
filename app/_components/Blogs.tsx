"use client";

import { Blog } from "../_types/Blog";
import Link from "next/link";

export default function Blogs({ blog }: { blog: Blog }) {
  return (
    <div className="flex flex-col gap-6">
      <img
        src={blog.cover_image.url}
        alt={blog.cover_image.alt}
        className="object-cover w-full h-48 md:h-80 lg:h-96"
      />
      <span className="text-sm flex gap-3 text-gray-400">
        <p>{blog.author.name}</p>
        <p>{blog.published_at}</p>
      </span>
      <h1 className="text-lg font-bold w-full">{blog.title}</h1>
      <p className="text-slate-500">{blog.excerpt}</p>
      <div className="flex gap-3">
        {blog.tags.map((tag) => (
          <div
            className="border border-purple-500 bg-white text-black rounded-xl text-xs px-3 py-1"
            key={tag}
          >
            {tag}
          </div>
        ))}
      </div>
      <Link
        className="px-3 py-1 border-3 bg-white text-black rounded-3xl self-start hover:bg-amber-400 transition-colors duration-500 ease-in-out"
        href={`/blog/${blog.slug}`}
      >
        Read more
      </Link>
    </div>
  );
}
