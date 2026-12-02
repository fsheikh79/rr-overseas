"use client";

import { Share2 } from "lucide-react";
import { toast } from "@/store/toast";

/** Native share sheet where available, otherwise copies the link. */
export function ShareButton({ title, path }: { title: string; path: string }) {
  const share = async () => {
    const url = new URL(path, window.location.origin).toString();
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // Dismissed by the user.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      toast({ tone: "success", message: "Link copied to clipboard" });
    } catch {
      toast({
        tone: "warning",
        message: "Couldn't copy the link. Please copy it from the address bar.",
      });
    }
  };
  return (
    <button
      type="button"
      onClick={share}
      aria-label={`Share ${title}`}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-white/95 text-forest shadow-soft transition-transform hover:scale-105"
    >
      <Share2 aria-hidden className="h-4 w-4" />
    </button>
  );
}
