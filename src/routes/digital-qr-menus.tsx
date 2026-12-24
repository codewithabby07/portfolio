import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/data/site";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HandwrittenWord, Reveal, SectionLabel } from "@/components/ui";
import {
  ExternalLink,
  MessageCircle,
  Smartphone,
  Zap,
  CheckCircle2,
  TrendingDown,
} from "lucide-react";

export const Route = createFileRoute("/digital-qr-menus")({
  component: DigitalQrMenusPage,
  head: () => ({
    meta: [
      { title: "Digital QR Menus for Cafes & Restaurants | CodeWithAbby" },
      {
        name: "description",
        content:
          "High-performance interactive digital QR menus for cafes and restaurants. Zero-wait mobile browsing, instant keyword dish search, dietary filters, and direct WhatsApp ordering.",
      },
      { property: "og:title", content: "Digital QR Menus for Cafes & Restaurants | CodeWithAbby" },
      {
        property: "og:description",
        content:
          "High-performance interactive digital QR menus for cafes and restaurants. Zero-wait mobile browsing and 1-tap WhatsApp ordering.",
      },
      { property: "og:url", content: `${site.url}/digital-qr-menus` },
      { property: "og:image", content: `${site.url}/images/projects/nt-cafe.png` },
    ],
    links: [{ rel: "canonical", href: `${site.url}/digital-qr-menus` }],
  }),
});

function DigitalQrMenusPage() {
  const whatsappUrl = `https://wa.me/917055859219?text=${encodeURIComponent(
    "Hi Abby! I want to get a Digital QR Menu built for my cafe/restaurant. Can we discuss features and pricing?"
  )}`;

  const menuShowcases = [
    {
      id: "quick-eat",
      title: "QUICK EAT CAFÉ",
      subtitle: "Zakir Nagar Main Road, Okhla, New Delhi",
      description:
        "High-conversion fast-casual digital ordering menu. Features loaded rolls, tandoori momos, Indo-Chinese noodles, and 1-tap WhatsApp delivery orders that route straight to the kitchen counter.",
      image: "/images/projects/quick-eat.png",
      liveUrl: "https://codewithabby07.github.io/quick-eat-cafe/",
      tech: ["HTML5", "Modern CSS", "JavaScript", "GitHub Pages", "WhatsApp API"],
      metrics: ["+190% Direct WhatsApp Orders", "Sub-Second Load Time", "Zero Aggregator Cuts"],
      highlights: [
        "Direct 1-tap WhatsApp express ordering",
        "Crispy rolls, momos & wok noodle showcase",
        "Vibrant neon Zakir Nagar hangout branding",
        "Google review badges & phone/direction links",
        "Mobile-first responsive fluid layout",
      ],
    },
    {
      id: "nt-cafe",
      title: "NT CAFÉ (FOOD HUB)",
      subtitle: "Civil Lines, Sir Syed Nagar, Aligarh",
      description:
        "Engineered for high-volume cafe crowds. Features instant keyword dish search across momos, pizzas, shakes, and burgers, with clear Pure Veg / Non-Veg toggles and zero-wait tabletop QR access.",
      image: "/images/projects/nt-cafe.png",
      liveUrl: "https://nt-cafe-menu.vercel.app/",
      tech: ["React", "Vite", "Tailwind CSS", "Vercel Edge"],
      metrics: ["100/100 Mobile Speed", "0ms App Download", "Sub-400ms Menu Load"],
      highlights: [
        "Live instant dish search bar",
        "Clear Pure Veg / Non-Veg dietary filters",
        "Horizontal scrolling category bar",
        "Mobile-optimized high-res food cards",
        "Direct call & location links",
      ],
    },
    {
      id: "antilia-menu",
      title: "ANTILIA RESTAURANT & BAR",
      subtitle: "Full-Service Dining & Bar",
      description:
        "A dark luxury interactive dining menu featuring table number selection, dynamic cart with automatic bill calculator, digital waiter call bell, and instant WhatsApp order formatting sent directly to the manager.",
      image: "/images/projects/antilia-menu.png",
      liveUrl: "https://antilia.pages.dev/",
      tech: ["Vanilla ES6", "HTML5", "Modern CSS", "Cloudflare Pages", "WhatsApp API"],
      metrics: ["100% Digital Order Flow", "Zero Aggregator Fees", "Table Specific Dispatch"],
      highlights: [
        "Interactive tabletop cart & bill calculation",
        "Automated WhatsApp receipt dispatch with table numbers",
        "One-tap 'Call Waiter' summoning bell",
        "Built-in staff admin toggle for live sold-out dishes",
        "Dark sushi & cocktail ambient design",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-white font-sans selection:bg-[#E44C1F] selection:text-white">
      <Navigation />

      <main className="relative pt-28 sm:pt-36 pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <Reveal className="border-b border-white/[0.08] pb-12">
            <SectionLabel>Hospitality engineering</SectionLabel>
            <h1 className="font-editorial-serif italic text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.05] mt-2">
              Digital QR{" "}
              <HandwrittenWord variant="swoosh" color="#F59E0B">
                <span className="text-[#F59E0B]">Menus</span>
              </HandwrittenWord>
            </h1>

            <p className="mt-4 max-w-3xl text-base sm:text-lg text-neutral-400 leading-relaxed font-sans">
              Stop making customers wait for physical paper menus or download 20MB scanned PDFs that freeze their phones. We build custom, ultra-fast mobile QR menu web applications with live dish search, tabletop cart calculation, and direct zero-commission WhatsApp ordering.
            </p>

            {/* Core Benefits */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-xl border border-white/[0.08] bg-[#141518] p-4 text-center">
                <TrendingDown className="h-5 w-5 text-emerald-400 mx-auto mb-2" />
                <span className="block font-bold text-lg text-white">0%</span>
                <span className="text-xs text-neutral-400">Commission fees</span>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#141518] p-4 text-center">
                <Zap className="h-5 w-5 text-amber-400 mx-auto mb-2" />
                <span className="block font-bold text-lg text-white">&lt; 400ms</span>
                <span className="text-xs text-neutral-400">Load time on mobile</span>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#141518] p-4 text-center">
                <Smartphone className="h-5 w-5 text-[#E44C1F] mx-auto mb-2" />
                <span className="block font-bold text-lg text-white">No app</span>
                <span className="text-xs text-neutral-400">Zero download required</span>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#141518] p-4 text-center">
                <MessageCircle className="h-5 w-5 text-emerald-400 mx-auto mb-2" />
                <span className="block font-bold text-lg text-white">WhatsApp</span>
                <span className="text-xs text-neutral-400">Direct order routing</span>
              </div>
            </div>
          </Reveal>

          {/* Live Showcases Section */}
          <div className="mt-16 space-y-12">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-xs font-mono text-[#F59E0B]">
                Proven in production
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
                Live client deployments
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 mt-2">
                Click any live demo to interact with real food categories, search dishes, and test the cart flow.
              </p>
            </div>

            {menuShowcases.map((showcase) => (
              <Reveal key={showcase.id}>
                <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141518] p-6 sm:p-8 lg:p-10 transition-colors duration-150 hover:border-white/20">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Left: Image & Live Link */}
                    <div className="lg:col-span-6 relative group">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-neutral-900">
                        <img
                          src={showcase.image}
                          alt={showcase.title}
                          className="h-full w-full object-cover object-top"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40" />

                        {/* Hover Overlay Button */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 bg-black/50 backdrop-blur-xs">
                          <a
                            href={showcase.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-white text-neutral-950 px-5 py-2.5 text-xs font-semibold"
                          >
                            <span>Open live website</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Tech Chips */}
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {showcase.tech.map((t, idx) => (
                          <span
                            key={idx}
                            className="rounded-md bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 text-[11px] font-mono text-neutral-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right: Content & Highlights */}
                    <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-6">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-[#F59E0B]">
                            {showcase.subtitle}
                          </span>
                          <span className="text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded border border-emerald-400/20">
                            Live in venue
                          </span>
                        </div>

                        <h3 className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                          {showcase.title}
                        </h3>

                        <p className="mt-3 text-sm text-neutral-400 leading-relaxed font-sans">
                          {showcase.description}
                        </p>

                        {/* Metric Highlights */}
                        <div className="mt-5 grid grid-cols-3 gap-2 py-3 border-y border-white/[0.08]">
                          {showcase.metrics.map((m, idx) => (
                            <div key={idx} className="text-center">
                              <span className="block text-xs font-semibold text-neutral-300 truncate">{m}</span>
                            </div>
                          ))}
                        </div>

                        {/* Highlights list */}
                        <div className="mt-5 space-y-2">
                          {showcase.highlights.map((h, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                              <CheckCircle2 className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Live Link Button */}
                      <div className="pt-4 flex flex-col sm:flex-row gap-3">
                        <a
                          href={showcase.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E44C1F] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#eb5a2f] transition-colors duration-150"
                        >
                          <span>Test live QR menu</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-neutral-200 hover:bg-white/[0.08] hover:text-white transition-colors duration-150"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-neutral-400" />
                          <span>Get one for your cafe</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Transparent One-Time Pricing */}
          <div className="mt-20">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-mono text-[#F59E0B]">
                One-time setup · Zero monthly rent
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
                Simple QR menu pricing
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                {
                  name: "Standard Café QR Menu",
                  price: "₹4,999",
                  sub: "One-time setup · 3-day delivery",
                  items: [
                    "Custom branded mobile web menu",
                    "Live dish search + Veg / Non-Veg filters",
                    "1-tap WhatsApp customer ordering",
                    "Print-ready table QR standee artwork",
                  ],
                  featured: false,
                },
                {
                  name: "Pro Restaurant + Staff Admin",
                  price: "₹8,999",
                  sub: "One-time setup · 5-day delivery",
                  items: [
                    "Everything in Standard Café QR Menu",
                    "Table-wise cart & live bill calculator",
                    "Staff admin toggle for sold-out dishes & prices",
                    "Digital 'Call Waiter' tabletop bell",
                  ],
                  featured: true,
                },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                    plan.featured
                      ? "border-[#F59E0B]/50 bg-[#17181d]"
                      : "border-white/[0.08] bg-[#141518]"
                  }`}
                >
                  <div>
                    <span className="text-xs font-mono text-neutral-400">
                      {plan.sub}
                    </span>
                    <h3 className="font-display mt-2 text-xl font-bold text-white">
                      {plan.name}
                    </h3>
                    <p className="mt-2 font-display text-3xl font-bold tabular-nums text-white">
                      {plan.price}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4 text-xs text-neutral-300">
                      {plan.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold transition-colors ${
                      plan.featured
                        ? "bg-[#E44C1F] text-white hover:bg-[#eb5a2f]"
                        : "border border-white/[0.12] bg-white/[0.04] text-neutral-200 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Request free demo menu</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom WhatsApp CTA */}
          <div className="mt-14 rounded-2xl border border-white/[0.08] bg-[#141518] p-8 sm:p-12 text-center max-w-4xl mx-auto">
            <span className="text-xs font-mono text-[#F59E0B]">
              See it before you pay ₹1
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-bold text-white mt-2">
              Send your menu photo — get a live preview in 24h
            </h3>
            <p className="mt-3 text-sm text-neutral-400 max-w-xl mx-auto leading-relaxed">
              Share your current paper menu or Zomato link on WhatsApp. We&apos;ll build a working sample for your café so you can test it on your own phone first.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E44C1F] px-6 py-3 text-xs font-semibold text-white hover:bg-[#eb5a2f] transition-colors duration-150"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send menu on WhatsApp (+91 7055859219)</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
