"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface FilterProps {
  tags: string[];
}

export default function Filter({ tags }: FilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const currentCategory = searchParams.get("category") ?? "all";

  function handleCategory(category: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "all" || !category) {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <select
      value={currentCategory}
      onChange={(e) => handleCategory(e.target.value)}
      className="bg-white text-black"
    >
      <option value="all">All</option>
      {tags.map((tag) => (
        <option value={tag} key={tag}>
          {tag}
        </option>
      ))}
    </select>
  );
}
