import { useState, lazy, Suspense } from "react";
import { Link } from "@tanstack/react-router";
import { projects, isFilled, type Project } from "@/data/projects";
import { Reveal, SectionLabel } from "@/components/ui";
import { ProjectModal } from "@/components/ProjectModal";
import { Testimonials } from "@/components/Testimonials";
import { cn } from "@/lib/cn";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";

const LazyProjectShelf3D = lazy(() =>
  import("@/components/ProjectShelf3D").then((m) => ({
    default: m.ProjectShelf3D,
  }))
);

function getProjectTags(project: Project): string[] {
  const customTags: Record<string, string[]> = {
    "sample-video": ["Video", "Streaming"],
    "santha-editing": ["Editing", "Creator"],
    "aqua-plumbing": ["Business", "Lead-Gen"],
    "silvane-estates": ["Editorial", "Estates"],
    "kevin-vfx": ["Video", "Creator"],
    "ai-startup-saas": ["SaaS", "Startup"],
    "alp-buildcon": ["Real Estate", "Infrastructure"],
    creavo: ["Creative", "Studio"],
    zainca: ["E-Commerce", "Luxury"],
    dentiva: ["Healthcare", "Clinic"],
    "review-funnel": ["SaaS", "Growth Tool"],
    "property-broker": ["Real Estate", "PropTech"],
    "aureline-interiors": ["Interior", "Architecture"],
    "nt-cafe": ["QR Menu", "Food Hub"],
    "antilia-menu": ["QR Menu", "Dining & Bar"],
    "quick-eat": ["QR Menu", "Café & Rolls"],
  };
  return customTags[project.id] || project.technologies.slice(0, 2);
}

const VERIFIED_CLIENT_SLUGS = new Set([
  "alp-buildcon",
  "zainca",
  "nt-cafe",
  "quick-eat",
  "antilia-menu",
  "kevin-vfx",
]);

const PIN_ASPECTS = [
  "aspect-[4/3]",
  "aspect-[16/10]",
  "aspect-[5/4]",
  "aspect-[16/11]",
];

function WorkCard({
  project,
  index,
  onOpenModal,
}: {
  project: Project;
  index: number;
  onOpenModal: (project: Project) => void;
}) {
  const tags = getProjectTags(project);
  const live = isFilled(project.liveUrl);
  const isVerifiedClient = VERIFIED_CLIENT_SLUGS.has(project.slug);
  const isContain = project.id === "alp-buildcon" || project.id === "creavo";
  const aspectClass = isContain
    ? "aspect-[16/10]"
    : PIN_ASPECTS[index % PIN_ASPECTS.length];

  return (
    <article className="group/card break-inside-avoid relative flex flex-col overflow-hidden rounded-[26px] border border-neutral-200/85 bg-white p-3 shadow-[0_2px_18px_-8px_rgba(17,24,39,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_24px_48px_-16px_rgba(17,24,39,0.14)]">
      {/* Pin Image Frame */}
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-[18px] cursor-pointer",
          aspectClass,
          isContain ? "bg-[#0B0C10]" : "bg-[#EFECE6]"
        )}
        onClick={() => onOpenModal(project)}
      >
        <img
          src={project.image}
          alt={`${project.title} live screenshot`}
          width={1200}
          height={750}
          loading="lazy"
          className={cn(
            "h-full w-full object-top transition-transform duration-500 ease-out group-hover/card:scale-[1.035]",
            isContain ? "object-contain p-3.5" : "object-cover"
          )}
        />

        {/* Hover-only Pinterest quick-view pill (keeps image artwork 100% clear at rest) */}
        <div className="pointer-events-none absolute top-3 right-3">
          <span className="opacity-0 translate-y-1 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all duration-200 inline-flex items-center gap-1 rounded-full bg-neutral-950/90 px-2.5 py-1 text-[10px] font-medium text-white shadow-sm">
            Quick view
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>

      {/* Pin Metadata & Copy */}
      <div className="px-2 pt-4 pb-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {isVerifiedClient ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live client
            </span>
          ) : null}
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#F5F2EC] px-2.5 py-0.5 text-[10.5px] font-medium text-neutral-600"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="mt-2.5 font-display text-lg sm:text-xl font-bold tracking-tight text-neutral-950 group-hover/card:text-[#E44C1F] transition-colors">
          <button
            type="button"
            onClick={() => onOpenModal(project)}
            className="text-left cursor-pointer"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-neutral-600 line-clamp-2">
          {project.tagline}
        </p>

        {/* Quiet Action Strip */}
        <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3">
          {live ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#E44C1F] transition-colors hover:text-neutral-950"
            >
              <span>Visit live site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenModal(project)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-800 hover:text-[#E44C1F] transition-colors cursor-pointer"
            >
              <span>Preview project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          )}

          <Link
            to="/work/$slug"
            params={{ slug: project.slug }}
            className="text-xs font-medium text-neutral-500 hover:text-neutral-950 transition-colors"
          >
            Case study →
          </Link>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const [activeTab, setActiveTab] = useState<string>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "shelf">("grid");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const FEATURED_SLUGS = [
    "alp-buildcon",
    "zainca",
    "nt-cafe",
    "quick-eat",
    "antilia-menu",
    "creavo",
  ];

  const tabs = [
    { id: "featured", label: "Curated Showcase" },
    { id: "restaurants-cafes", label: "Café QR Menus" },
    { id: "construction-real-estate", label: "Business & Real Estate" },
    { id: "healthcare-clinics", label: "Healthcare & Services" },
    { id: "all", label: "All Projects" },
  ];

  const displayedProjects = (() => {
    if (activeTab === "featured") {
      return projects.filter((p) => FEATURED_SLUGS.includes(p.slug));
    }
    if (activeTab === "all") {
      return projects;
    }
    return projects.filter((p) => p.industrySlug === activeTab);
  })();

  return (
    <section
      id="work"
      className="relative scroll-mt-24 bg-[#FAF8F5] text-neutral-900 py-16 md:py-24 border-t border-neutral-200/80"
      aria-labelledby="work-heading"
    >
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionLabel className="text-neutral-500">Selected Work</SectionLabel>
        </Reveal>

        <Reveal className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-neutral-200/90 pb-8">
          <div className="max-w-2xl">
            <h2
              id="work-heading"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 leading-[1.08]"
            >
              Curated{" "}
              <span className="font-editorial-serif italic font-normal text-[#E44C1F]">
                client boards
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
              Live websites and café QR menus crafted for real founders—clean code, sharp typography, and sub-second mobile performance.
            </p>
          </div>

          <Link
            to="/work"
            className="group inline-flex items-center gap-2 self-start lg:self-end rounded-full bg-neutral-950 px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#E44C1F]"
          >
            <span>Explore full archive</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        {/* Pinterest-style Pill Filter Strip + Quiet 3D Shelf Toggle */}
        <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setViewMode("grid");
                  }}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 cursor-pointer",
                    isActive && viewMode === "grid"
                      ? "bg-neutral-950 text-white shadow-sm"
                      : "bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-950"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setViewMode((prev) => (prev === "grid" ? "shelf" : "grid"))
            }
            className={cn(
              "inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer",
              viewMode === "shelf"
                ? "bg-[#E44C1F] border-[#E44C1F] text-white"
                : "bg-white border-neutral-200 text-neutral-700 hover:border-neutral-300"
            )}
          >
            {viewMode === "shelf" ? (
              <>
                <Layers className="h-3.5 w-3.5" />
                <span>Board view</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5 text-[#E44C1F]" />
                <span>3D shelf</span>
              </>
            )}
          </button>
        </div>

        {/* Masonry Pinboard or 3D Shelf */}
        {viewMode === "shelf" ? (
          <div className="mt-8 rounded-[28px] overflow-hidden border border-neutral-200 bg-neutral-950">
            <Suspense
              fallback={
                <div className="flex h-[460px] items-center justify-center text-sm text-neutral-400">
                  Loading interactive 3D shelf…
                </div>
              }
            >
              <LazyProjectShelf3D />
            </Suspense>
          </div>
        ) : (
          <div className="mt-8 columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {displayedProjects.map((project, index) => (
              <WorkCard
                key={project.id}
                project={project}
                index={index}
                onOpenModal={setSelectedProject}
              />
            ))}
          </div>
        )}

        {/* Embedded Client Testimonials Strip */}
        <Testimonials embedded />
      </div>
    </section>
  );
}
