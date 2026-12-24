import { createFileRoute, Link } from "@tanstack/react-router";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HandwrittenWord, Reveal, SectionLabel } from "@/components/ui";
import {
  ArrowRight,
  ExternalLink,
  MessageCircle,
} from "lucide-react";

export const Route = createFileRoute("/website-development")({
  component: WebsiteDevelopmentPage,
  head: () => ({
    meta: [
      { title: "Custom Website Development | CodeWithAbby" },
      {
        name: "description",
        content:
          "Bespoke React, Next.js, and TypeScript web development engineered for speed, authority, and conversion. Founded by Syed Abbas Ali in Delhi, India.",
      },
      { property: "og:title", content: "Custom Website Development | CodeWithAbby" },
      {
        property: "og:description",
        content:
          "Bespoke React, Next.js, and TypeScript web development engineered for speed, authority, and conversion.",
      },
      { property: "og:url", content: `${site.url}/website-development` },
      { property: "og:image", content: `${site.url}/images/og.jpg` },
    ],
    links: [{ rel: "canonical", href: `${site.url}/website-development` }],
  }),
});

function WebsiteDevelopmentPage() {
  const whatsappUrl = `https://wa.me/917055859219?text=${encodeURIComponent(
    "Hi Abby! I want to discuss a custom website development project for my business."
  )}`;

  // All bespoke website development projects (excluding QR menus and templates)
  const websiteProjects = projects.filter(
    (p) =>
      !["nt-cafe", "antilia-menu", "quick-eat"].includes(p.slug) &&
      !p.category.toLowerCase().includes("menu") &&
      !p.category.toLowerCase().includes("template")
  );

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-white font-sans selection:bg-[#E44C1F] selection:text-white">
      <Navigation />

      <main className="relative pt-28 sm:pt-36 pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <Reveal className="border-b border-white/[0.08] pb-12">
            <SectionLabel>Core studio discipline</SectionLabel>
            <h1 className="font-editorial-serif italic text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.05] mt-2">
              Website{" "}
              <HandwrittenWord variant="swoosh" color="#E44C1F">
                <span className="text-[#E44C1F]">Development</span>
              </HandwrittenWord>
            </h1>

            <p className="mt-4 max-w-3xl text-base sm:text-lg text-neutral-400 leading-relaxed font-sans">
              We design, engineer, and deploy high-performance custom websites and web applications tailored to your business objectives. Direct engineering by Syed Abbas Ali with zero agency bloat.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E44C1F] px-6 py-3 text-xs font-semibold text-white hover:bg-[#eb5a2f] transition-colors duration-150"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Discuss your project</span>
              </a>

              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-6 py-3 text-xs font-medium text-neutral-200 hover:bg-white/[0.08] hover:text-white transition-colors duration-150"
              >
                <span>View all {projects.length} projects</span>
                <ArrowRight className="h-3.5 w-3.5 text-neutral-400" />
              </Link>
            </div>
          </Reveal>

          {/* All Live Website Projects */}
          <div className="mt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono text-[#E44C1F]">
                  Selected work
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-white mt-1">
                  Client websites and web platforms
                </h2>
              </div>
              <span className="text-xs font-mono text-neutral-400">
                Showing <strong className="text-white font-medium">{websiteProjects.length}</strong> production websites
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {websiteProjects.map((project) => (
                <div
                  key={project.id}
                  className="group rounded-2xl border border-white/[0.08] bg-[#141518] p-6 transition-colors duration-150 hover:border-white/20 hover:bg-[#18191d]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-neutral-900 mb-6">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40" />

                    <div className="absolute top-3 left-3">
                      <span className="rounded-md bg-black/70 border border-white/10 px-2.5 py-0.5 text-[11px] font-mono text-neutral-300 backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-white text-black px-3.5 py-1.5 text-xs font-semibold hover:bg-neutral-200 transition-colors duration-150"
                      >
                        <span>Live site</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#E44C1F] transition-colors duration-150">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-400 line-clamp-2 leading-relaxed">
                      {project.tagline}
                    </p>

                    <div className="pt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((t, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 text-[10px] font-mono text-neutral-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Packages & NGO Support */}
          <div className="mt-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono text-[#E44C1F]">
                  Transparent investment
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-white mt-1">
                  Clear scopes, fixed pricing
                </h2>
              </div>
              <span className="text-xs font-mono text-neutral-400">
                25% after scope approval · 75% on handover
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "Starter Business Site",
                  price: "₹14,999",
                  usd: "$299",
                  turnaround: "5–7 business days",
                  desc: "For local businesses, consultants, and service brands needing immediate credibility.",
                  items: [
                    "Custom React / Next.js responsive UI",
                    "WhatsApp & email lead routing",
                    "Google Search indexing & Schema",
                    "Mobile speed & asset optimization",
                  ],
                  featured: false,
                },
                {
                  name: "Growth Web Platform",
                  price: "₹29,999",
                  usd: "$599",
                  turnaround: "10–14 business days",
                  desc: "Multi-page agency, real estate, or SaaS site built to rank and capture qualified leads.",
                  items: [
                    "Full multi-page SEO & blog architecture",
                    "Interactive showcases & booking flows",
                    "Database / CMS / API integrations",
                    "30 days complimentary post-launch support",
                  ],
                  featured: true,
                },
                {
                  name: "NGO, Clinic & Institutional",
                  price: "₹19,999+",
                  usd: "$399+",
                  turnaround: "7–14 business days",
                  desc: "Trust-first portals for NGOs, trusts, clinics, and schools across India.",
                  items: [
                    "UPI / Razorpay donation or booking setup",
                    "Transparency, 80G & annual report pages",
                    "WCAG accessibility & low-data speed",
                    "100% ownership with zero SaaS fees",
                  ],
                  featured: false,
                },
              ].map((pkg) => (
                <div
                  key={pkg.name}
                  className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                    pkg.featured
                      ? "border-[#E44C1F]/60 bg-[#17181d]"
                      : "border-white/[0.08] bg-[#141518]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-neutral-400">
                        {pkg.turnaround}
                      </span>
                      {pkg.featured && (
                        <span className="rounded-md bg-[#E44C1F]/15 border border-[#E44C1F]/30 px-2 py-0.5 text-[10px] font-mono text-[#E44C1F]">
                          Most popular
                        </span>
                      )}
                    </div>
                    <h3 className="font-display mt-3 text-xl font-bold text-white">
                      {pkg.name}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-3xl font-bold tabular-nums text-white">
                        {pkg.price}
                      </span>
                      <span className="text-xs font-mono text-neutral-500">
                        ({pkg.usd} intl.)
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs text-neutral-400 leading-relaxed">
                      {pkg.desc}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4 text-xs text-neutral-300">
                      {pkg.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#E44C1F]">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to="/contact"
                    className={`mt-6 inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                      pkg.featured
                        ? "bg-[#E44C1F] text-white hover:bg-[#eb5a2f]"
                        : "border border-white/[0.12] bg-white/[0.04] text-neutral-200 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    Request free scope &amp; preview →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Consultation CTA */}
          <div className="mt-16 rounded-2xl border border-white/[0.08] bg-[#141518] p-8 sm:p-12 text-center max-w-4xl mx-auto">
            <span className="text-xs font-mono text-[#E44C1F]">
              Zero-risk kickoff
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
              Start with a free 15-min audit or 1-page preview
            </h3>
            <p className="mt-2 text-sm text-neutral-400 max-w-xl mx-auto leading-relaxed">
              Send your current website or business name on WhatsApp. We review what&apos;s blocking your leads and share a custom homepage preview before you pay anything.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E44C1F] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#eb5a2f] transition-colors duration-150"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Get free website audit</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-6 py-2.5 text-xs font-medium text-neutral-200 hover:bg-white/[0.08] hover:text-white transition-colors duration-150"
              >
                <span>Submit project brief</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
