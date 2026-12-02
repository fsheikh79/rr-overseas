"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { DesktopNav } from "./DesktopNav";
import { HeaderActions } from "./HeaderActions";
import { MobileDrawer } from "./MobileDrawer";
import { SearchDialog } from "./SearchDialog";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow",
        scrolled ? "border-gold/30 shadow-soft" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-site items-center gap-2 px-3 sm:h-20 sm:gap-3 sm:px-6 lg:px-8 xl:px-6">
        <Logo />
        <div className="flex flex-1 justify-center">
          <DesktopNav />
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <SearchDialog />
          <HeaderActions />
          <Link href="/contact" className="btn-gold ml-1.5 hidden px-4 lg:inline-flex">
            Get a Quote <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
          <MobileDrawer />
        </div>
      </div>
    </header>
  );
}
