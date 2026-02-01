"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

function CapacityFilter() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const activeFilter = searchParams.get("capacity") ?? "all";

  function handleFilter(filter) {
    const params = new URLSearchParams(searchParams);
    if (filter === "all") params.delete("capacity");
    else params.set("capacity", filter);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="border border-primary-800 flex">
      <Button
        isActive={activeFilter === "all"}
        onClick={() => handleFilter("all")}
      >
        All cabins
      </Button>
      <Button
        isActive={activeFilter === "small"}
        onClick={() => handleFilter("small")}
      >
        1&mdash;3 guests
      </Button>
      <Button
        isActive={activeFilter === "medium"}
        onClick={() => handleFilter("medium")}
      >
        4&mdash;7 guests
      </Button>
      <Button
        isActive={activeFilter === "large"}
        onClick={() => handleFilter("large")}
      >
        8&mdash;12 guests
      </Button>
    </div>
  );
}

function Button({ children, isActive, onClick }) {
  return (
    <button
      className={`px-5 py-2 hover:bg-primary-700 ${isActive ? "bg-primary-700 text-primary-50" : ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default CapacityFilter;
