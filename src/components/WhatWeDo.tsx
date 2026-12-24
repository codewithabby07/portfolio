import { Link } from "@tanstack/react-router";
import { Reveal, SectionLabel, HandwrittenWord } from "@/components/ui";
import { services as studioCapabilities } from "@/data/services";
import { UtensilsCrossed, Code2, ArrowUpRight } from "lucide-react";

export function WhatWeDo() {
  const disciplines = [
    {
      id: "website-development",
      title: "Website Development",
      subtitle: "Business & NGO Platforms",
      icon: Code2,
      iconColor: "text-[#E44C1F]",
      description:
        "Bespoke React and Next.js platforms engineered for authority, Google search visibility, and consistent client inquiries.",
      image: "/images/projects/alp-buildcon.jpg",
      href: "/website-development",
      cta: "Explore custom websites",
      highlight: "6–14 day delivery",
    },
    {
      id: "digital-qr-menus",
      title: "Digital QR Menus",
      subtitle: "Cafés & Restaurants",
      icon: UtensilsCrossed,
      iconColor: "text-amber-400",
      description:
        "Sub-second tabletop QR menus with instant dish filtering, live table carts, and zero-commission WhatsApp ordering.",
      image: "/images/projects/antilia-menu.png",
      href: "/digital-qr-menus",
      cta: "Explore QR menus",
      highlight: "Live demos",
    },
  ];

  return (
    <section
      id="what-we-do"
      className="relative scroll-mt-24 bg-[#070709] text-white py-16 md:py-24 border-t border-white/[0.08]"
      aria-labelledby="what-we-do-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionLabel className="text-neutral-400">
            What we build
          </SectionLabel>
        </Reveal>

        <Reveal className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <h2
            id="what-we-do-heading"
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]"
          >
            Two things,{" "}
            <HandwrittenWord variant="swoosh" color="#E44C1F">
              <span className="font-editorial-serif italic font-normal text-[#E44C1F]">
                crafted
              </span>
            </HandwrittenWord>{" "}
            deeply
          </h2>
          <p className="max-w-md text-sm sm:text-base text-neutral-400 leading-relaxed font-sans">
            Focused execution on custom websites for growing businesses and commission-free digital QR menus for cafés &amp; restaurants.
          </p>
        </Reveal>

        {/* 2 Curated Gallery Showcase Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {disciplines.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="h-full">
                <Link
                  to={item.href}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#101115] p-3 sm:p-4 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#14151a] hover:shadow-[0_24px_60px_-20px_rgba(228,76,31,0.18)] cursor-pointer h-full"
                >
                  <div>
                    {/* Editorial Visual Pin Frame (100% unobstructed artwork) */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/[0.08] bg-neutral-950">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Editorial Card Body */}
                    <div className="px-3 pt-5 pb-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center rounded-full bg-white/[0.05] border border-white/[0.1] px-3 py-1 text-[11px] font-medium text-neutral-300">
                          {item.subtitle}
                        </span>
                        <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-neutral-950">
                          {item.highlight}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.05] border border-white/[0.1]">
                          <Icon className={`h-4 w-4 ${item.iconColor}`} />
                        </div>
                        <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-white group-hover:text-[#E44C1F] transition-colors duration-200">
                          {item.title}
                        </h3>
                      </div>

                      <p className="mt-2.5 text-sm text-neutral-400 leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="px-3 pb-2 pt-3">
                    <div className="flex items-center justify-between border-t border-white/[0.08] pt-3.5 text-xs font-medium text-neutral-300 group-hover:text-white transition-colors duration-200">
                      <span>{item.cta}</span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] border border-white/[0.1] group-hover:bg-[#E44C1F] group-hover:border-[#E44C1F] group-hover:text-white transition-colors duration-200">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Clean Tactile Capabilities Strip */}
        <div className="mt-8 rounded-[24px] border border-white/[0.08] bg-[#101115] p-5 sm:px-6 sm:py-5">
          <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-white/[0.06] lg:hidden">
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
              Core Capabilities
            </span>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#E44C1F] hover:underline shrink-0"
            >
              <span>All capabilities</span>
              <span>→</span>
            </Link>
          </div>

          <div className="mt-3.5 lg:mt-0 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center gap-2">
              <span className="hidden lg:inline-block text-xs font-mono uppercase tracking-wider text-neutral-400 mr-2">
                Capabilities:
              </span>
              {studioCapabilities.slice(0, 6).map((cap) => (
                <Link
                  key={cap.slug}
                  to="/services/$slug"
                  params={{ slug: cap.slug }}
                  className="group/cap flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-2 lg:px-3.5 lg:py-1.5 text-[11.5px] lg:text-xs text-neutral-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-white transition-colors min-w-0"
                >
                  <span className="font-mono text-[10px] text-[#E44C1F] shrink-0">
                    {cap.number}
                  </span>
                  <span className="font-medium leading-snug truncate">
                    {cap.shortTitle}
                  </span>
                </Link>
              ))}
            </div>
            <Link
              to="/services"
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-[#E44C1F] hover:underline shrink-0"
            >
              <span>All capabilities</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
