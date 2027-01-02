import { createFileRoute, Link } from "@tanstack/react-router";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Reveal, SectionLabel } from "@/components/ui";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Languages,
  MessageCircle,
  QrCode,
  SearchCheck,
  Stethoscope,
} from "lucide-react";

const PAGE_TITLE =
  "Medical Website Development for Pharmacies, Clinics & Doctors | CodeWithAbby";
const PAGE_DESCRIPTION =
  "Custom medical website development in India for medical stores, retail pharmacies, dental clinics, diagnostic labs, and hospitals. Built with online appointment booking, drug licence display, stock lookup, bilingual EN/Hindi support, and Google SEO.";

export const Route = createFileRoute("/medical-website-development")({
  component: MedicalWebsiteDevelopmentPage,
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      {
        name: "keywords",
        content:
          "medical website development, medical store website, pharmacy website design, pharmacy compliance portal, clinic website developer India, doctor appointment website, hospital website development, healthcare website design, CodeWithAbby",
      },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      {
        property: "og:url",
        content: `${site.url}/medical-website-development`,
      },
      {
        property: "og:image",
        content: `${site.url}/images/projects/pharmacy-portal.png`,
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      {
        name: "twitter:image",
        content: `${site.url}/images/projects/pharmacy-portal.png`,
      },
    ],
    links: [
      {
        rel: "canonical",
        href: `${site.url}/medical-website-development`,
      },
    ],
  }),
});

const MEDICAL_MODULES = [
  {
    icon: FileCheck2,
    title: "Pharmacy & Drug Licence Display",
    description:
      "Public display for Form 20/21 retail drug licences, issuing authority, validity dates, and registered pharmacist registration numbers.",
  },
  {
    icon: SearchCheck,
    title: "Medicine Stock & Price Lookup",
    description:
      "Searchable public stock disclosure table with admin CSV and Excel upload so pharmacies can update available items in seconds.",
  },
  {
    icon: Stethoscope,
    title: "Doctor Appointment Booking",
    description:
      "Mobile-first booking flow allowing patients to pick a specialist, select a clinic slot, and confirm visits directly on WhatsApp or email.",
  },
  {
    icon: QrCode,
    title: "Printable Counter QR Notices",
    description:
      "Built-in A4 printable store notice and QR code generator so walk-in patients can scan store timings, desk contact, and licence records.",
  },
  {
    icon: Languages,
    title: "Bilingual English & Hindi UI",
    description:
      "Instant language switch between English and Hindi so patients across Uttar Pradesh, Delhi NCR, and all Indian states can read clearly.",
  },
  {
    icon: CheckCircle2,
    title: "Medical Local SEO & Speed",
    description:
      "Structured schema markup, Google Maps integration, fast mobile load speed, and clear procedure pages built to rank on Google Search.",
  },
];

const MEDICAL_FAQS = [
  {
    q: "How much does a medical store or clinic website cost?",
    a: "A clean medical store or clinic informational website starts at ₹6,999, while full pharmacy compliance portals with admin dashboards and online booking range from ₹12,999 to ₹24,999 with zero monthly lock-in.",
  },
  {
    q: "Can my staff update medicine stock, doctors, or clinic timings easily?",
    a: "Yes. Every pharmacy portal and clinic platform comes with a protected admin screen or CSV/Excel upload tool so non-technical staff can update timings, licence info, or listings without touching code.",
  },
  {
    q: "Do you support Hindi and English bilingual medical websites?",
    a: "Yes. As seen in our live Arogya Seva Medical Store portal, visitors can switch cleanly between English and Hindi across public store info and stock pages.",
  },
  {
    q: "How fast can you launch a website for a clinic, lab, or pharmacy?",
    a: "Most medical store and clinic websites go from brief to live domain deployment in 5 to 12 business days, with live preview links shared along the way.",
  },
];

function MedicalWebsiteDevelopmentPage() {
  const whatsappUrl = `https://wa.me/917055859219?text=${encodeURIComponent(
    "Hi Abby! I want to build a medical website for my pharmacy, clinic, or healthcare practice."
  )}`;

  const medicalProjects = projects.filter(
    (p) => p.industrySlug === "healthcare-clinics"
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Medical Website Development",
    name: "Medical, Pharmacy & Clinic Website Development",
    description: PAGE_DESCRIPTION,
    url: `${site.url}/medical-website-development`,
    provider: {
      "@type": "ProfessionalService",
      name: "CodeWithAbby",
      url: `${site.url}/`,
      telephone: site.phone.replace(/\s+/g, ""),
      areaServed: "India",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: MEDICAL_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Medical Website Development",
        item: `${site.url}/medical-website-development`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-white font-sans selection:bg-[#E44C1F] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navigation />

      <main className="relative pt-28 sm:pt-36 pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <Reveal className="border-b border-white/[0.08] pb-12">
            <SectionLabel>Healthcare &amp; Medical Solutions</SectionLabel>
            <h1 className="font-display mt-3 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]">
              Medical Website{" "}
              <span className="font-editorial-serif italic font-normal text-[#E44C1F]">
                Development
              </span>
            </h1>

            <p className="mt-5 max-w-3xl text-base sm:text-lg text-neutral-400 leading-relaxed">
              Fast, trustworthy websites for medical stores, retail pharmacies, clinics, doctors, and diagnostic labs across India. Built directly by Syed Abbas Ali for patient trust, compliance transparency, and Google search rankings.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#E44C1F] px-7 py-3.5 text-xs font-semibold text-white hover:bg-[#eb5a2f] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Discuss your medical website</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-6 py-3.5 text-xs font-medium text-neutral-200 hover:bg-white/[0.08] hover:text-white transition-colors"
              >
                <span>Request free demo plan</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          {/* Live Medical Portfolio Projects */}
          <section className="mt-16" aria-labelledby="medical-portfolio-heading">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#E44C1F]">
                  Live Work
                </span>
                <h2
                  id="medical-portfolio-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-white mt-1"
                >
                  Pharmacy &amp; clinic websites we built
                </h2>
              </div>
              <span className="text-xs text-neutral-400">
                {medicalProjects.length} medical projects live
              </span>
            </div>

            <div className="mt-8 grid gap-7 md:grid-cols-2">
              {medicalProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#101115] p-4 transition-all duration-200 hover:border-white/20"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-white/[0.08] bg-neutral-950">
                      <img
                        src={project.image}
                        alt={`${project.title} medical website preview`}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="eager"
                      />
                    </div>

                    <div className="px-2 pt-5 pb-2">
                      <div className="flex flex-wrap gap-1.5 mb-2.5">
                        <span className="rounded-full bg-white/[0.06] border border-white/[0.1] px-2.5 py-0.5 text-[11px] font-medium text-neutral-300">
                          {project.category}
                        </span>
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-white/[0.03] border border-white/[0.07] px-2.5 py-0.5 text-[11px] text-neutral-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#E44C1F] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 mx-2 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E44C1F] px-5 py-2 text-xs font-semibold text-white hover:bg-[#eb5a2f] transition-colors"
                    >
                      <span>Open live website</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <Link
                      to="/work/$slug"
                      params={{ slug: project.slug }}
                      className="text-xs font-medium text-neutral-300 hover:text-white transition-colors"
                    >
                      Read case study →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* What We Include in Medical Websites */}
          <section className="mt-20 border-t border-white/[0.08] pt-16">
            <span className="text-xs font-mono uppercase tracking-wider text-[#E44C1F]">
              Built for Healthcare
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white mt-2">
              Features built for pharmacies, clinics &amp; doctors
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MEDICAL_MODULES.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.title}
                    className="rounded-[22px] border border-white/[0.08] bg-[#101115] p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] border border-white/[0.09] text-[#E44C1F]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Medical Pricing Tiers */}
          <section className="mt-20 border-t border-white/[0.08] pt-16">
            <span className="text-xs font-mono uppercase tracking-wider text-[#E44C1F]">
              Transparent Pricing
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white mt-2">
              Packages for medical stores &amp; clinics
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                {
                  name: "Medical Store / Clinic Starter",
                  price: "₹6,999",
                  turnaround: "5 to 7 days",
                  desc: "Clean, fast public website for a local clinic, doctor, or medical store with Google Maps, timings, and WhatsApp booking.",
                  points: [
                    "Custom Next.js / React design",
                    "Doctor or store overview + hours",
                    "WhatsApp appointment & inquiry CTA",
                    "Local Google SEO setup",
                  ],
                },
                {
                  name: "Pharmacy Compliance Portal",
                  price: "₹12,999",
                  turnaround: "7 to 10 days",
                  featured: true,
                  desc: "Complete pharmacy information and compliance display system like Arogya Seva Medical Store with admin dashboard and QR tools.",
                  points: [
                    "Drug licence (Form 20/21) & pharmacist display",
                    "Stock disclosure with CSV/Excel upload",
                    "Printable A4 counter notice + store QR code",
                    "Bilingual English & Hindi toggle",
                  ],
                },
                {
                  name: "Multi-Doctor Clinic / Hospital",
                  price: "₹19,999+",
                  turnaround: "10 to 14 days",
                  desc: "Full healthcare platform for multi-specialty clinics, nursing homes, and diagnostic centers with booking slots and patient guides.",
                  points: [
                    "Multi-step online slot booking flow",
                    "Doctor directory & department pages",
                    "Diagnostic test catalog & prep FAQs",
                    "30 days post-launch technical support",
                  ],
                },
              ].map((tier) => (
                <div
                  key={tier.name}
                  className={`flex flex-col justify-between rounded-[24px] border p-6 sm:p-7 ${
                    tier.featured
                      ? "border-[#E44C1F]/60 bg-[#141519]"
                      : "border-white/[0.08] bg-[#101115]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[#E44C1F]">
                        {tier.turnaround}
                      </span>
                      {tier.featured ? (
                        <span className="rounded-full bg-[#E44C1F]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#E44C1F]">
                          Most Popular
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {tier.name}
                    </h3>
                    <p className="mt-2 font-display text-3xl font-bold text-white">
                      {tier.price}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                      {tier.desc}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4 text-xs text-neutral-300">
                      {tier.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#E44C1F] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 inline-flex items-center justify-center rounded-full py-3 px-5 text-xs font-semibold transition-colors ${
                      tier.featured
                        ? "bg-[#E44C1F] text-white hover:bg-[#eb5a2f]"
                        : "border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.1]"
                    }`}
                  >
                    Get started on WhatsApp
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section className="mt-20 border-t border-white/[0.08] pt-16">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Common questions on medical websites
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {MEDICAL_FAQS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-white/[0.08] bg-[#101115] p-6"
                >
                  <h3 className="font-semibold text-white text-sm sm:text-base">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
