import { useState, lazy, Suspense } from "react";
import { Link } from "@tanstack/react-router";
import { projects, isFilled, type Project } from "@/data/projects";
import { Reveal, SectionLabel } from "@/components/ui";
import { ProjectModal } from "@/components/ProjectModal";
import { Testimonials } from "@/components/Testimonials";
import { cn } from "@/lib/cn";

const LazyProjectShelf3D = lazy(() =>
  import("@/components/ProjectShelf3D").then((m) => ({ default: m.ProjectShelf3D }))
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
    "creavo": ["Creative", "Studio"],
    "zainca": ["E-Commerce", "Luxury"],
    "dentiva": ["Healthcare", "Clinic"],
    "review-funnel": ["SaaS", "Growth Tool"],
    "property-broker": ["Real Estate", "PropTech"],
    "aureline-interiors": ["Interior", "Architecture"],
    "nt-cafe": ["QR Menu", "Food Hub"],
    "antilia-menu": ["QR Menu", "Dining & Bar"],
    "quick-eat": ["QR Menu", "Café & Rolls"],
  };

  if (customTags[project.slug] || customTags[project.id]) {
    return customTags[project.slug] || customTags[project.id];
  }

  return [project.category.split("&")[0].trim(), project.technologies[0] || "Web"];
}

function renderStyledTitle(project: Project) {
  const customTitles: Record<string, { main: string; accent: string }> = {
    "alp-buildcon": { main: "ALP", accent: "Buildcon" },
    "creavo": { main: "Creavo", accent: "Studio" },
    "zainca": { main: "Zainca", accent: "Lifestyle" },
    "dentiva": { main: "Dentiva", accent: "Clinic" },
    "review-funnel": { main: "Review", accent: "Funnel" },
    "property-broker": { main: "Abby Real", accent: "Estate" },
    "sample-video": { main: "Sample", accent: "Video" },
    "santha-editing": { main: "Santha", accent: "Editing" },
    "aqua-plumbing": { main: "Aqua", accent: "Plumbing" },
    "silvane-estates": { main: "Silvane", accent: "Estates" },
    "kevin-vfx": { main: "Kevin", accent: "VFX" },
    "ai-startup-saas": { main: "AI Startup", accent: "SaaS" },
    "aureline-interiors": { main: "Aureline", accent: "Interiors" },
    "nt-cafe": { main: "NT Café", accent: "Food Hub" },
    "antilia-menu": { main: "Antilia", accent: "Restaurant" },
    "quick-eat": { main: "Quick Eat", accent: "Café" },
  };

  const item = customTitles[project.slug] || customTitles[project.id];
  if (item) {
    return (
      <span>
        {item.main} <span className="text-[#E44C1F]">{item.accent}</span>
      </span>
    );
  }

  const parts = project.title.trim().split(" ");
  if (parts.length === 1) {
    return (
      <span className="capitalize">
        {project.title.toLowerCase()} <span className="text-[#E44C1F]">Studio</span>
      </span>
    );
  }
  const mainPart = parts.slice(0, -1).join(" ");
  const lastPart = parts[parts.length - 1];

  return (
    <span className="capitalize">
      {mainPart.toLowerCase()} <span className="text-[#E44C1F]">{lastPart.toLowerCase()}</span>
    </span>
  );
}

const VERIFIED_CLIENT_SLUGS = new Set([
  "alp-buildcon",
  "zainca",
  "nt-cafe",
  "quick-eat",
  "antilia-menu",
  "kevin-vfx",
]);

function WorkCard({
  project,
  onOpenModal,
}: {
  project: Project;
  onOpenModal: (project: Project) => void;
}) {
  const tags = getProjectTags(project);
  const live = isFilled(project.liveUrl);
  const isVerifiedClient = VERIFIED_CLIENT_SLUGS.has(project.slug);
  const isContain = project.id === "alp-buildcon" || project.id === "creavo";

  return (
    <article className="group/card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E44C1F]/40">
      {/* Top Image Thumbnail Container */}
      <div
        className="relative h-[200px] sm:h-[240px] md:h-[260px] w-full overflow-hidden bg-[#F4F1EC] cursor-pointer"
        onClick={() => onOpenModal(project)}
      >
        <img
          src={project.image}
          alt={`${project.title} live screenshot`}
          width={1200}
          height={750}
          loading="lazy"
          className={cn(
            "h-full w-full object-top transition-transform duration-500 ease-out group-hover/card:scale-[1.03]",
            isContain ? "object-contain p-3 bg-[#0A0A0E]" : "object-cover"
          )}
        />
      </div>

      {/* Card Content Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 gap-3">
        <div>
          {/* Primary Category Tag & Client Status */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              {tags.slice(0, 1).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[#E44C1F]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#E44C1F]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span
              className={cn(
                "rounded-md px-2 py-0.5 text-[10px] font-mono",
                isVerifiedClient
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-neutral-100 text-neutral-600 border border-neutral-200"
              )}
            >
              {isVerifiedClient ? "Client Live" : "Studio Build"}
            </span>
          </div>

          {/* Title */}
          <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 transition-colors group-hover/card:text-[#E44C1F]">
            {renderStyledTitle(project)}
          </h3>

          {/* Description */}
          <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Footer Actions / Links */}
        <div className="mt-2 pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
          {live ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E44C1F] transition-colors hover:text-neutral-950"
            >
              <span>Visit live site</span>
              <span>↗</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenModal(project)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E44C1F] cursor-pointer"
            >
              <span>View specs</span>
              <span>→</span>
            </button>
          )}

          <Link
            to="/work/$slug"
            params={{ slug: project.slug }}
            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:border-[#E44C1F] hover:bg-[#E44C1F] hover:text-white"
          >
            <span>Case study</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<string>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "shelf">("grid");

  const tabs = [
    { id: "featured", label: "Featured" },
    { id: "all", label: "All Projects" },
    { id: "restaurants-cafes", label: "Digital QR Menus" },
    { id: "construction-real-estate", label: "Real Estate" },
    { id: "healthcare-clinics", label: "Healthcare" },
  ];

  // Top 6 flagship projects for clean homepage scannability (full catalog on /work)
  const FEATURED_SLUGS = [
    "alp-buildcon",
    "zainca",
    "nt-cafe",
    "quick-eat",
    "antilia-menu",
    "creavo",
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
      className="relative scroll-mt-24 bg-white text-neutral-900 py-16 md:py-24 border-t border-neutral-200"
      aria-labelledby="work-heading"
    >
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-neutral-200 pb-8">
            <div>
              <SectionLabel className="text-neutral-500">
                Selected work
              </SectionLabel>
              <h2
                id="work-heading"
                className="font-display mt-2 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950"
              >
                Built different,{" "}
                <span className="text-[#E44C1F]">shipped live</span>
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-xl leading-relaxed">
                Each project with its own voice, structure, and conversion path. All running in production right now.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {/* Optional 3D Shelf View Toggle */}
              <div className="hidden md:inline-flex items-center rounded-lg border border-neutral-300 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    viewMode === "grid"
                      ? "bg-neutral-950 text-white"
                      : "text-neutral-600 hover:text-neutral-950"
                  )}
                >
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("shelf")}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    viewMode === "shelf"
                      ? "bg-neutral-950 text-white"
                      : "text-neutral-600 hover:text-neutral-950"
                  )}
                >
                  3D Archive
                </button>
              </div>

              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-900 hover:border-[#E44C1F] hover:bg-[#E44C1F] hover:text-white transition-colors shrink-0"
              >
                <span>All {projects.length} projects</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </Reveal>

        {viewMode === "shelf" ? (
          <div className="mt-8 rounded-2xl overflow-hidden border border-neutral-200">
            <Suspense
              fallback={
                <div className="flex h-[520px] items-center justify-center bg-[#08090c] text-xs font-mono text-neutral-400">
                  Loading 3D studio shelf...
                </div>
              }
            >
              <LazyProjectShelf3D />
            </Suspense>
          </div>
        ) : (
          <>
            {/* Filter Tabs */}
            <div className="mt-8 flex flex-wrap items-center gap-2 pb-2">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer",
                      active
                        ? "bg-neutral-950 text-white"
                        : "bg-white text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 border border-neutral-200"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Project Cards Grid */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {displayedProjects.map((project) => (
                <WorkCard
                  key={project.id}
                  project={project}
                  onOpenModal={setSelectedProject}
                />
              ))}
            </div>
          </>
        )}

        <Testimonials embedded />
      </div>
    </section>
  );
}

