import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BotanicalLeaves } from "@/components/ui/BotanicalLeaves";
import { Container } from "@/components/ui/Container";

interface CtaBandProps {
  title: string;
  body: string;
}

/** Closing green band with quote and contact actions. */
export function CtaBand({ title, body }: CtaBandProps) {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative overflow-hidden bg-green-band py-14 text-white"
    >
      <BotanicalLeaves tone="dark" flip className="absolute -top-8 -right-16 h-[140%] w-[320px]" />
      <Container className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
        <div>
          <h2 id="cta-title" className="text-2xl text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 max-w-xl text-white/85">{body}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/quote" className="btn-gold px-7 py-3 text-base">
            Request a Quote <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-white/60 px-7 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-forest"
          >
            Contact Us
          </Link>
        </div>
      </Container>
    </section>
  );
}
