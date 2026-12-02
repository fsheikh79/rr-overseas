"use client";

import { Send } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

/** Same footprint as the real form, so nothing shifts when it swaps in. */
function Placeholder() {
  return (
    <div aria-hidden className="flex rounded-full bg-white p-1">
      <span className="flex-1 px-4 py-2 text-sm text-muted">Your email address</span>
      <span className="btn-gold px-4 py-2">
        <Send className="h-4 w-4" />
      </span>
    </div>
  );
}

const NewsletterForm = dynamic(() => import("./NewsletterForm").then((m) => m.NewsletterForm), {
  ssr: false,
  loading: Placeholder,
});

/**
 * Loads the validated newsletter form (React Hook Form + Zod) only when the
 * footer approaches the viewport, keeping form code out of every page's
 * first load.
 */
export function LazyNewsletterForm() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <div ref={ref}>{visible ? <NewsletterForm /> : <Placeholder />}</div>;
}
