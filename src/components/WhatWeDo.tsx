import { Link } from "@tanstack/react-router";
import { Reveal, SectionLabel, HandwrittenWord } from "@/components/ui";
import { LayoutTemplate, UtensilsCrossed, Code2, ArrowUpRight } from "lucide-react";

export function WhatWeDo() {
  const services = [
    {
      id: "website-development",
      title: "Website Development",
      badge: "",
      badgeColor: "",
      icon: Code2,
      iconColor: "text-[#E44C1F]",
      description:
        "Custom React and Next.js digital platforms engineered for brand authority, high conversion, and sub-second edge response times.",
      image: "/images/projects/alp-buildcon.jpg",
      href: "/website-development",
      cta: "Explore custom websites",
      highlight: "15+ builds",
    },
    {
      id: "digital-qr-menus",
      title: "Digital QR Menus",
      badge: "",
      badgeColor: "",
      icon: UtensilsCrossed,
      iconColor: "text-amber-400",
      description:
        "Sub-second interactive mobile menus with live table carts, dietary filters, and direct WhatsApp ordering without commissions.",
      image: "/images/projects/antilia-menu.png",
      href: "/digital-qr-menus",
      cta: "Explore QR menus",
      highlight: "Live demos",
    },
    {
      id: "templates",
      title: "Website Templates",
      badge: "From ₹99",
      badgeColor: "bg-rose-500/10 text-rose-300 border-rose-500/20",
      icon: LayoutTemplate,
      iconColor: "text-rose-400",
      description:
        "Interactive websites for celebrations, apologies, and love letters with background audio, animations, and customized copy.",
      image: "/templates/cute-apology/cover-v1.webp",
      href: "/templates",
      cta: "Explore templates",
      highlight: "₹99 only",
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
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-white/[0.08] pb-10">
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
            From high-conversion enterprise platforms to lightning-fast cafe menus and viral ₹99 interactive templates. Click any service to explore.
          </p>
        </Reveal>

        {/* 3 Service Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {services.map((item) => {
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
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141518] via-transparent to-transparent opacity-60" />

                      {/* Top Badges */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        {item.badge ? (
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md ${item.badgeColor}`}
                          >
                            <span>{item.badge}</span>
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="inline-flex items-center rounded-md bg-black/70 border border-white/10 backdrop-blur-md px-2 py-0.5 text-[11px] font-mono text-neutral-300">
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
      </div>
    </section>
  );
}
