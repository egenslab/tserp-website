"use client";

import { useState } from "react";
import type { Post } from "@/lib/content";
import { PostCard } from "./ui";

const PAGE = 15;

/** Category chips that filter the blog grid, showing PAGE articles at a time with a "Load more" button. */
export default function BlogFilter({ posts, categories, total }: { posts: Post[]; categories: { name: string; count: number }[]; total: number }) {
  const [cat, setCat] = useState("all");
  const [limit, setLimit] = useState(PAGE);
  const matches = posts.filter((p) => cat === "all" || p.cat === cat);
  const visible = new Set(matches.slice(0, limit).map((p) => p.slug));
  const chips = [{ id: "all", name: "All", count: total }, ...categories.map((c) => ({ id: c.name, ...c }))];
  return (
    <>
      <div className="blog-filter" role="group" aria-label="Filter articles by category">
        {chips.map((c) => (
          <button key={c.id} className={cat === c.id ? "active" : undefined} aria-pressed={cat === c.id} onClick={() => { setCat(c.id); setLimit(PAGE); }}>
            {c.name} <em>{c.count}</em>
          </button>
        ))}
      </div>
      <div className="post-grid" id="postGrid">
        {posts.map((p) => <PostCard key={p.slug} p={p} hidden={!visible.has(p.slug)} />)}
      </div>
      {matches.length > limit && (
        <div className="blog-more">
          <button type="button" className="btn btn-outline" onClick={() => setLimit((n) => n + PAGE)}>Load more articles</button>
        </div>
      )}
    </>
  );
}
