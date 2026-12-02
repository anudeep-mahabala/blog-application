import Blogs from "./_components/Blogs";
import blogPost from "./_lib/data.json";

export default function Page() {
  return (
    <div>
      <h1 className="text-center text-7xl my-10 underline">Blog</h1>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-3 p-3">
        {blogPost.blogs.map((blog) =>
          blog.status === "published" ? (
            <Blogs blog={blog} key={blog.id} />
          ) : (
            ""
          ),
        )}
      </div>
    </div>
  );
}
