import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full p-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex">
          <h1>Blog</h1>
        </div>
        <div className="flex flex-col gap-3 items-center justify-center">
          <Link href="/home">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Comtact</Link>
          <Link href="/blogs">Blogs</Link>
        </div>
      </div>
    </footer>
  );
}
