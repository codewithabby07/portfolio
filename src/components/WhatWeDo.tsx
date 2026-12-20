import { Link } from "@tanstack/react-router";
import { Reveal, SectionLabel, HandwrittenWord } from "@/components/ui";
import { services as studioCapabilities } from "@/data/services";
import { LayoutTemplate, UtensilsCrossed, Code2, ArrowUpRight } from "lucide-react";

export function WhatWeDo() {
  const disciplines = [
    {
      id: "website-development",
      title: "Website Development",
      icon: Code2,
      iconColor: "text-[#E44C1F]",
      description:
        "Custom React and Next.js business platforms engineered for trust, Google rankings, and qualified client leads.",
      image: "/images/projects/alp-buildcon.jpg",
      href: "/website-development",
      cta: "Explore custom websites",
      highlight: "6–14 day delivery",
    },
    {
      id: "digital-qr-menus",
      title: "Digital QR Menus",
      icon: UtensilsCrossed,
      iconColor: "text-amber-400",
      description:
        "Sub-second interactive café and restaurant menus with live table carts and zero-commission WhatsApp ordering.",
      image: "/images/projects/antilia-menu.png",
      href: "/digital-qr-menus",
      cta: "Explore QR menus",
      highlight: "Live demos",
    },
    {
      id: "templates",
      title: "Website Templates",
      icon: LayoutTemplate,
      iconColor: "text-[#EE95BB]",
      description:
        "Interactive personalized websites for birthdays, apologies, and celebrations with custom photos, music, and instant delivery.",
      image: "/images/templates/cute-apology.png",
      href: "/templates",
      cta: "Browse templates",
      highlight: "Instant delivery",
    },
  ];

  return (
    <section
      id="what-we-do"
      className="relative scroll-mt-24 border-t border-white/[0.08] bg-[#0c0d0f] text-white py-16 md:py-24"
      aria-labelledby="what-we-do-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <SectionLabel>Studio disciplines</SectionLabel>
            <h2
              id="what-we-do-heading"
              className="font-display mt-2 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white"
            >
              What We{" "}
              <HandwrittenWord variant="swoosh" color="#E44C1F">
                <span className="text-[#E44C1F]">Build</span>
              </HandwrittenWord>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-neutral-400 leading-relaxed font-sans">
            Choose your track: custom websites for growing businesses, commission-free café QR menus, or instant personalized gift &amp; celebration websites.
          </p>
        </Reveal>

        {/* 3 Service Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {disciplines.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="h-full">
                <Link
                  to={item.href}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141518] transition-colors duration-150 hover:border-white/20 hover:bg-[#18191d] cursor-pointer h-full"
                >
                  <div>
                    {/* Visual Preview Header Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-neutral-900">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141518]/80 via-transparent to-transparent opacity-60" />

                      {/* Single Quiet Meta Pill */}
                      <div className="absolute top-3.5 right-3.5">
                        <span className="inline-flex items-center rounded-md bg-black/75 border border-white/10 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-mono text-neutral-200">
                          {item.highlight}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08]">
                          <Icon className={`h-4 w-4 ${item.iconColor}`} />
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#E44C1F] transition-colors duration-150">
                          {item.title}
                        </h3>
                      </div>

                      <p className="mt-3 text-sm text-neutral-400 leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="px-6 pb-6 pt-2">
                    <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs font-medium text-neutral-400 group-hover:text-white transition-colors duration-150">
                      <span>{item.cta}</span>
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/[0.04] border border-white/[0.08] group-hover:bg-[#E44C1F] group-hover:border-[#E44C1F] group-hover:text-white transition-colors duration-150">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Structured Studio Capabilities Strip */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#141518] p-5 sm:px-6 sm:py-5">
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
                  className="group/cap flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-2.5 lg:px-3 lg:py-1.5 text-[11.5px] lg:text-xs text-neutral-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-white transition-colors min-w-0"
                >
                  <span className="font-mono text-[10px] text-[#E44C1F] shrink-0">
                    {cap.number}
                  </span>
                  <span className="font-medium leading-snug">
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
