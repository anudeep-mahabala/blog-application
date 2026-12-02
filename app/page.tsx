import Blogs from "./_components/Blogs";
import blogPost from "./_lib/data.json";

export default function Page() {
  return (
    <div>
      <h1 className="text-center">Blog</h1>
      <div className="grid grid-cols-3 gap-3">
        {blogPost.blogs.map((blog) => (
          <Blogs blog={blog} key={blog.id} />
        ))}
      </div>
    </div>
  );
}
