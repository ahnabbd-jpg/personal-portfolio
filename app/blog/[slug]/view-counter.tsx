"use client";
import { useEffect } from "react";
export default function ViewCounter({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `portfolio-post-view:${slug}`;
    const previous = Number(localStorage.getItem(key) || 0);
    if (previous && Date.now() - previous < 86_400_000) return;
    fetch(`/api/posts/${encodeURIComponent(slug)}/view`, { method: "POST" })
      .then(response => { if (response.ok) localStorage.setItem(key, String(Date.now())); })
      .catch(() => {});
  }, [slug]);
  return null;
}
