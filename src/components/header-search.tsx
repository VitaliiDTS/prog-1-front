"use client";

import Form from "next/form";
import { useSearchParams } from "next/navigation";
import { MAX_SEARCH_LENGTH } from "@/lib/search-params";

interface SearchBoxProps {
  defaultValue?: string;
}

export function SearchBox({ defaultValue }: SearchBoxProps) {
  return (
    <Form action="/" role="search" className="flex min-w-0 flex-[1_1_16rem]">
      <label className="flex min-h-12 flex-1 cursor-text items-center gap-2.5 rounded-2xl bg-sand px-4 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          className="shrink-0 text-muted"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <span className="sr-only">Search restaurants</span>
        <input
          name="q"
          type="search"
          defaultValue={defaultValue}
          maxLength={MAX_SEARCH_LENGTH}
          placeholder="Search restaurants"
          className="min-w-0 flex-1 bg-transparent text-base outline-none focus-visible:outline-none"
        />
      </label>
    </Form>
  );
}

export function HeaderSearch() {
  const query = useSearchParams().get("q") ?? "";
  return <SearchBox key={query} defaultValue={query} />;
}
