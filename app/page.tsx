import Blogs from "./_components/Blogs";
import Filter from "./_components/Filter";
import SearchBox from "./_components/SearchBox";
import blogPost from "./_lib/data.json";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q = "", category = "all" } = await searchParams;
  const query = q.trim().toLowerCase();

  const tags: string[] = Array.from(
    new Set(blogPost.blogs.flatMap((blog) => blog.tags)),
  );

  const filteredBlogs = blogPost.blogs.filter((blog) => {
    const isPublished = blog.status === "published";
    const matchesQuery =
      query.length === 0 || blog.title.toLowerCase().includes(query);
    const matchesCategory = category === "all" || blog.tags.includes(category);
    return isPublished && matchesQuery && matchesCategory;
  });
  return (
    <div>
      <div className="flex flex-col md:flex-row items-center justify-between">
        <h1 className="text-center text-7xl my-10 underline">Blog</h1>
        <div className="flex gap-10">
          <SearchBox />
          <Filter tags={tags} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-3 p-3">
        {filteredBlogs.map((blog) => (
          <Blogs blog={blog} key={blog.id} />
        ))}
      </div>
    </div>
  );
}
