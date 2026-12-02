import type { Country } from "@/types";

function Item({ country }: { country: Country }) {
  return (
    <li className="flex shrink-0 items-center gap-2.5 rounded-full border border-gold/40 bg-white px-4 py-2 shadow-soft">
      <span
        aria-hidden
        className="flex h-7 w-7 items-center justify-center rounded-full bg-green-band text-[0.65rem] font-bold tracking-wide text-gold-light"
      >
        {country.code}
      </span>
      <span className="text-sm font-medium whitespace-nowrap text-forest">{country.name}</span>
    </li>
  );
}

/** Infinite CSS marquee (transform only); pauses on hover, static when reduced motion. */
export function CountryMarquee({ title, countries }: { title: string; countries: Country[] }) {
  return (
    <section
      aria-labelledby="marquee-title"
      className="overflow-hidden border-y border-gold/25 bg-trust py-10"
    >
      <h2
        id="marquee-title"
        className="text-center font-tagline text-2xl font-semibold text-forest italic"
      >
        {title}
      </h2>
      <div className="group relative mt-6 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-[marquee_45s_linear_infinite] gap-4 group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-4">
          <ul className="flex gap-4" aria-label="Export countries">
            {countries.map((c) => (
              <Item key={c.code} country={c} />
            ))}
          </ul>
          <ul className="flex gap-4 motion-reduce:hidden" aria-hidden>
            {countries.map((c) => (
              <Item key={c.code} country={c} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
