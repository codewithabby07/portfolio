import { Reveal, SectionLabel } from "@/components/ui";

const testimonials = [
  {
    id: 1,
    quote:
      "Abby delivered our corporate platform in record time without compromising on quality. Every detail was sharp, and clients noticed the difference immediately.",
    name: "Syed Mujahid Ali",
    title: "Founder & CEO",
    company: "ALP Buildcon",
    href: "https://alpbuildcon.com/",
    initial: "S",
  },
  {
    id: 2,
    quote:
      "Working directly with Abby was smooth and easy. He understood our product line from day one and built an ecommerce storefront that actually represents our brand.",
    name: "Zain",
    title: "Director",
    company: "Zainca Enterprises",
    href: "https://zaincaenterprises.in/",
    initial: "Z",
  },
  {
    id: 3,
    quote:
      "Our table QR menu loads instantly even on busy evening crowds, and customers order straight on WhatsApp with zero commission cuts.",
    name: "NT Café Management",
    title: "Hospitality Client",
    company: "NT Café Food Hub",
    href: "https://nt-cafe-menu.vercel.app/",
    initial: "N",
  },
];

export function Testimonials({ embedded = false }: { embedded?: boolean }) {
  const inner = (
    <div className={embedded ? "mt-16 pt-14 border-t border-neutral-200" : "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"}>
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <SectionLabel className="text-neutral-500">Client feedback</SectionLabel>
            <h3
              id="testimonials-heading"
              className="font-display mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-neutral-950"
            >
              Trusted by <span className="text-[#E44C1F]">real founders &amp; venues</span>
            </h3>
          </div>
          <p className="max-w-sm text-xs sm:text-sm text-neutral-600">
            Direct collaboration from initial scope to live production launch.
          </p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.id} delay={i * 0.06}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 transition-colors duration-150 hover:border-neutral-300">
              <div>
                <span className="font-serif text-4xl leading-none text-[#E44C1F]/40 select-none" aria-hidden>
                  &ldquo;
                </span>
                <blockquote className="mt-2 text-sm leading-relaxed text-neutral-700">
                  {t.quote}
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-950 font-display text-xs font-bold text-white uppercase">
                    {t.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold text-neutral-950 truncate">
                      {t.name}
                    </p>
                    <p className="text-[11px] text-neutral-500 truncate">
                      {t.title}, {t.company}
                    </p>
                  </div>
                </div>
                <a
                  href={t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-[#E44C1F] hover:underline shrink-0"
                >
                  Live site ↗
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );

  if (embedded) return inner;

  return (
    <section
      id="testimonials"
      className="relative scroll-mt-24 bg-white py-16 md:py-24 border-t border-neutral-200"
      aria-labelledby="testimonials-heading"
    >
      {inner}
    </section>
  );
}
