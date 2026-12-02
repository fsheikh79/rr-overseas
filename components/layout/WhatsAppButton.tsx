import { BrandIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/utils";

/** Floating WhatsApp shortcut, in its own landmark so it isn't orphaned content. */
export function WhatsAppButton() {
  return (
    <aside
      aria-label="Quick contact"
      className="fixed right-4 bottom-4 z-40 h-14 w-14 sm:right-6 sm:bottom-6"
    >
      <a
        href={whatsappLink(siteConfig.whatsappNumber, siteConfig.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex h-full w-full items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft-lg transition-transform hover:scale-105"
      >
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 motion-reduce:hidden"
        />
        <BrandIcon name="WhatsApp" className="relative h-7 w-7" />
      </a>
    </aside>
  );
}
