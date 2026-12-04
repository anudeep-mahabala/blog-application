"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function SearchBox() {
  const router = useRouter();
  const pathname = usePathname();
  const searchQuery = useSearchParams();
  const currentQuery = searchQuery.get("q") ?? "";

  function handleBox(value: string) {
    const params = new URLSearchParams(searchQuery.toString());
    if (value) {
      params.set("q", value);
    } else {
      params.delete("q");
    }
    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  }

  return (
    <input
      type="search"
      value={currentQuery}
      onChange={(e) => handleBox(e.target.value)}
      placeholder="Search your Blog..."
      className="px-3 py-2 bg-white text-black"
    />
  );
}
