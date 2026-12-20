import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { templates, type WebsiteTemplate } from "@/data/templates";
import { site } from "@/data/site";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { TemplateOrderModal } from "@/components/TemplateOrderModal";
import { HandwrittenWord, Reveal, SectionLabel } from "@/components/ui";
import {
  Eye,
  Music,
  Smartphone,
  Zap,
  ShoppingBag,
  Star,
  Cake,
  HeartHandshake,
  Flower2,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/templates/")({
  component: TemplatesGallery,
  head: () => ({
    meta: [
      { title: "CodeWithAbby Website Templates — Bouquets, Birthday & Apology Sites (₹49+)" },
      {
        name: "description",
        content:
          "Explore CodeWithAbby website templates starting at ₹49. Animated Moonlit Sakura digital bouquets, Interactive Birthday Wish websites, 3D Birthday Scrapbook, and Cute Apology websites personalized with your names, photos, and music.",
      },
      {
        name: "keywords",
        content:
          "CodeWithAbby templates, digital bouquet website, moonlit sakura bouquet, CodeWithAbby website templates, interactive birthday wish website, cute apology website template, 3D birthday scrapbook",
      },
      { property: "og:title", content: "CodeWithAbby Website Templates — Bouquets, Birthday & Apology Sites (₹49+)" },
      {
        property: "og:description",
        content:
          "Browse viral aesthetic CodeWithAbby website templates & digital bouquets starting at just ₹49. Personalized within minutes.",
      },
      { property: "og:url", content: "https://codwithabby.vercel.app/templates" },
      { property: "og:image", content: "https://codwithabby.vercel.app/images/templates/cute-apology.png" },
    ],
    links: [{ rel: "canonical", href: "https://codwithabby.vercel.app/templates" }],
  }),
});

type CategoryFilter = "all" | "birthday" | "apology" | "bouquet";

function TemplatesGallery() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [selectedTemplate, setSelectedTemplate] = useState<WebsiteTemplate | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const handleOpenOrder = (tpl: WebsiteTemplate) => {
    setSelectedTemplate(tpl);
    setIsOrderModalOpen(true);
  };

  const filteredTemplates = useMemo(() => {
    if (selectedCategory === "all") return templates;
    if (selectedCategory === "birthday") {
      return templates.filter((t) => t.category.toLowerCase().includes("birthday"));
    }
    if (selectedCategory === "bouquet") {
      return templates.filter(
        (t) =>
          t.category.toLowerCase().includes("bouquet") ||
          t.slug.includes("bouquet")
      );
    }
    if (selectedCategory === "apology") {
      return templates.filter(
        (t) =>
          t.category.toLowerCase().includes("love") ||
          t.category.toLowerCase().includes("relationship") ||
          t.slug.includes("sorry") ||
          t.slug.includes("apology") ||
          t.slug.includes("cute-website-v2")
      );
    }
    return templates;
  }, [selectedCategory]);

  const birthdayCount = templates.filter((t) => t.category.toLowerCase().includes("birthday")).length;
  const bouquetCount = templates.filter(
    (t) => t.category.toLowerCase().includes("bouquet") || t.slug.includes("bouquet")
  ).length;
  const apologyCount = templates.filter(
    (t) =>
      t.category.toLowerCase().includes("love") ||
      t.category.toLowerCase().includes("relationship") ||
      t.slug.includes("sorry") ||
      t.slug.includes("apology") ||
      t.slug.includes("cute-website-v2")
  ).length;

  const templatesSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "CodeWithAbby Website Templates",
      description:
        "Interactive personalized website templates for birthdays, apologies, and celebrations.",
      url: "https://codwithabby.vercel.app/templates",
      numberOfItems: templates.length,
      itemListElement: templates.map((tpl, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: tpl.name,
          description: tpl.tagline,
          image: `https://codwithabby.vercel.app${tpl.previewImage}`,
          url: `https://codwithabby.vercel.app/templates/preview?template=${tpl.slug}`,
          brand: {
            "@type": "Brand",
            name: "CodeWithAbby",
          },
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: tpl.price,
            availability: "https://schema.org/InStock",
          },
        },
      })),
    }),
    []
  );

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-white font-sans selection:bg-[#E44C1F] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(templatesSchema) }}
      />
      <Navigation />

      {/* Customization Order Modal */}
      <TemplateOrderModal
        template={selectedTemplate}
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />

      <main className="relative pt-28 sm:pt-36 pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Hero Header */}
          <Reveal className="border-b border-white/[0.08] pb-10">
            <SectionLabel>Curated gift sites &amp; digital cards</SectionLabel>
            <h1 className="font-editorial-serif italic text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.05] mt-2">
              Website{" "}
              <HandwrittenWord variant="swoosh" color="#EE95BB">
                <span className="text-[#EE95BB]">Templates</span>
              </HandwrittenWord>
            </h1>

            <p className="mt-4 max-w-2xl text-base sm:text-lg text-neutral-400 leading-relaxed font-sans">
              Interactive gift experiences, digital bouquets, and birthday microsites crafted with clean motion and custom music—personalized with your names, notes, and photos.
            </p>

            {/* Value Badges */}
            <div className="mt-6 grid grid-cols-1 sm:inline-grid sm:grid-cols-3 gap-2.5 text-xs text-neutral-300">
              <span className="inline-flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.08] px-3.5 py-2 text-neutral-300">
                <Music className="h-3.5 w-3.5 text-[#EE95BB] shrink-0" />
                <span>Custom soundtrack included</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.08] px-3.5 py-2 text-neutral-300">
                <Smartphone className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>Smooth mobile &amp; desktop UI</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.08] px-3.5 py-2 text-neutral-300">
                <Zap className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <span>Private link via WhatsApp</span>
              </span>
            </div>
          </Reveal>

          {/* Category Filter Section */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div className="flex flex-wrap items-center gap-2">
              {/* All Templates */}
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-white text-black"
                    : "bg-white/[0.04] text-neutral-300 border border-white/[0.08] hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <span>All templates</span>
                <span
                  className={`text-[11px] rounded px-1.5 py-0.5 font-mono ${
                    selectedCategory === "all" ? "bg-black/10 text-black" : "bg-white/10 text-neutral-400"
                  }`}
                >
                  {templates.length}
                </span>
              </button>

              {/* Birthday Category */}
              <button
                type="button"
                onClick={() => setSelectedCategory("birthday")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  selectedCategory === "birthday"
                    ? "bg-[#E44C1F] text-white"
                    : "bg-white/[0.04] text-neutral-300 border border-white/[0.08] hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <Cake className="h-3.5 w-3.5" />
                <span>Birthday</span>
                <span
                  className={`text-[11px] rounded px-1.5 py-0.5 font-mono ${
                    selectedCategory === "birthday" ? "bg-black/20 text-white" : "bg-white/10 text-neutral-400"
                  }`}
                >
                  {birthdayCount}
                </span>
              </button>

              {/* Apology & Love Category */}
              <button
                type="button"
                onClick={() => setSelectedCategory("apology")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  selectedCategory === "apology"
                    ? "bg-[#E44C1F] text-white"
                    : "bg-white/[0.04] text-neutral-300 border border-white/[0.08] hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <HeartHandshake className="h-3.5 w-3.5" />
                <span>Apology &amp; Love</span>
                <span
                  className={`text-[11px] rounded px-1.5 py-0.5 font-mono ${
                    selectedCategory === "apology" ? "bg-black/20 text-white" : "bg-white/10 text-neutral-400"
                  }`}
                >
                  {apologyCount}
                </span>
              </button>

              {/* Bouquets & Gifts Category */}
              <button
                type="button"
                onClick={() => setSelectedCategory("bouquet")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  selectedCategory === "bouquet"
                    ? "bg-[#E44C1F] text-white"
                    : "bg-white/[0.04] text-neutral-300 border border-white/[0.08] hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <Flower2 className="h-3.5 w-3.5" />
                <span>Bouquets</span>
                <span
                  className={`text-[11px] rounded px-1.5 py-0.5 font-mono ${
                    selectedCategory === "bouquet" ? "bg-black/20 text-white" : "bg-white/10 text-neutral-400"
                  }`}
                >
                  {bouquetCount}
                </span>
              </button>
            </div>

            {/* Status counter */}
            <span className="text-xs font-mono text-neutral-400">
              Showing <strong className="text-white font-medium">{filteredTemplates.length}</strong> of {templates.length} templates
            </span>
          </div>

          {/* Templates Comparison Grid (2 cols tablet, 4 cols desktop for exact 4+4 balance) */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredTemplates.map((tpl) => {
              const discountPct = Math.round(((tpl.originalPrice - tpl.price) / tpl.originalPrice) * 100);
              return (
                <Reveal key={tpl.id} className="h-full">
                  <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141518] p-5 transition-colors duration-150 hover:border-white/20">
                    <div>
                      {/* Preview Image Card (Directly clickable on mobile & desktop) */}
                      <Link
                        to="/templates/preview"
                        search={{ template: tpl.slug }}
                        className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-neutral-900"
                      >
                        <img
                          src={tpl.previewImage}
                          alt={tpl.name}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-50" />

                        {/* Top Left Badge */}
                        <div className="absolute top-3 left-3">
                          <span className="inline-flex items-center rounded-md bg-black/75 border border-white/15 px-2.5 py-0.5 text-[11px] font-mono text-neutral-200 backdrop-blur-md">
                            <span>{tpl.badge || "Trending"}</span>
                          </span>
                        </div>

                        {/* Mobile-visible + Desktop hover Live Demo pill */}
                        <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 text-neutral-950 px-3 py-1.5 text-[11px] font-semibold shadow-sm md:opacity-90 md:group-hover:opacity-100 transition-opacity">
                          <Eye className="h-3 w-3" />
                          <span>Live demo</span>
                        </div>
                      </Link>

                      {/* Category + Price Stack (Zero text truncation) */}
                      <div className="mt-4 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono text-[#EE95BB]">
                            {tpl.category}
                          </span>
                          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded border border-emerald-400/20 shrink-0">
                            {discountPct}% off
                          </span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-2xl font-bold tabular-nums text-white">
                            {tpl.currency}{tpl.price}
                          </span>
                          <span className="text-xs text-neutral-500 tabular-nums line-through">
                            {tpl.currency}{tpl.originalPrice}
                          </span>
                        </div>
                      </div>

                      <h2 className="font-display mt-2 text-lg font-bold tracking-tight text-white">
                        {tpl.name}
                      </h2>

                      <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed line-clamp-2">
                        {tpl.tagline}
                      </p>

                      {/* Key Specs: Photo Capacity + Social Proof */}
                      <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[11px] font-mono text-neutral-300">
                        <span className="rounded-md bg-white/[0.04] border border-white/[0.08] px-2 py-0.5">
                          {tpl.maxPhotos === 0
                            ? "Animated ASCII"
                            : tpl.maxPhotos === 1
                            ? "1 Photo"
                            : `Up to ${tpl.maxPhotos} Photos`}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.04] border border-white/[0.08] px-2 py-0.5">
                          <ShoppingBag className="h-3 w-3 text-neutral-400" />
                          <span>{tpl.ordersCount.toLocaleString()}+</span>
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.04] border border-white/[0.08] px-2 py-0.5">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span>{tpl.rating}</span>
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center gap-2.5">
                      <Link
                        to="/templates/preview"
                        search={{ template: tpl.slug }}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-neutral-200 hover:bg-white/[0.08] hover:text-white transition-colors duration-150"
                      >
                        <Eye className="h-3.5 w-3.5 text-neutral-400" />
                        <span>Demo</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleOpenOrder(tpl)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#E44C1F] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#eb5a2f] transition-colors duration-150 cursor-pointer"
                      >
                        <span>Customize • {tpl.currency}{tpl.price}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* 3-Step Process */}
          <div className="mt-16 rounded-2xl border border-white/[0.08] bg-[#141518] p-8 sm:p-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono text-[#E44C1F]">
                3-step process
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                How customization works
              </h3>
              <p className="text-sm text-neutral-400">
                No technical skills required. We personalize and deploy your site on a private link.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#E44C1F]/15 text-[#E44C1F] font-mono text-xs font-semibold">
                  1
                </span>
                <h4 className="font-medium text-base text-white">Fill editable details</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Click 'Customize' and enter names, dates, message, and optional personal photos.
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/[0.08] text-white font-mono text-xs font-semibold">
                  2
                </span>
                <h4 className="font-medium text-base text-white">Pay via UPI or WhatsApp</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Scan our Paytm UPI QR code and verify UTR instantly, or confirm your order directly on WhatsApp.
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 space-y-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-400 font-mono text-xs font-semibold">
                  3
                </span>
                <h4 className="font-medium text-base text-white">Receive your private link</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Receive your live personalized website link on WhatsApp and email ready to share.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
