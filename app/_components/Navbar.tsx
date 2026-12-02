import { Menu } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full sticky top-0 z-50 my-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between shadow-xl rounded-2xl px-4 py-3">
        <h1 className="text-xl font-bold tracking-wider">Header</h1>
        <div className=" items-center justify-end gap-10 hidden md:flex">
          <Link href="/home">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/blogs">Blogs</Link>
        </div>
        <Menu className="md:hidden" />
      </div>
    </nav>
  );
}
