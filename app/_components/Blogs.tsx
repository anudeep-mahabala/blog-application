"use client";

import { Blog } from "../_types/Blog";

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
          <div className="border border-purple-500 bg-white text-black rounded-xl text-xs px-3 py-1 ">
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
}
