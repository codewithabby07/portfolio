import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { templates, getTemplateBySlug, type WebsiteTemplate } from "@/data/templates";
import { TemplateOrderModal } from "@/components/TemplateOrderModal";
import { ArrowLeft, Sparkles, ExternalLink, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/templates/preview")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      template: typeof search.template === "string" ? search.template : undefined,
    };
  },
  component: TemplateDemoPreview,
  head: () => ({
    meta: [
      { title: "Live Demo Preview — Website Templates (₹99) | CodeWithAbby" },
      {
        name: "description",
        content:
          "Test live working demos of our viral aesthetic website templates. Interactive animations, music, and personalized order for ₹99.",
      },
    ],
  }),
});

function TemplateDemoPreview() {
  const search = Route.useSearch();
  const templateSlug = search.template || "birthday-wish";
  const template: WebsiteTemplate = getTemplateBySlug(templateSlug) || templates[0];
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen w-screen bg-neutral-950 text-white overflow-hidden">
      {/* Top Floating Control Bar */}
      <header className="relative z-30 flex items-center justify-between gap-4 border-b border-white/10 bg-neutral-950/95 px-4 sm:px-6 py-3 backdrop-blur-xl shrink-0">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <Link
            to="/templates"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-neutral-300 hover:bg-white/[0.08] hover:text-white transition-colors duration-150 shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Back to templates</span>
            <span className="sm:hidden">Back</span>
          </Link>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-display text-sm sm:text-base font-semibold text-white truncate">
                {template.name}
              </h1>
              <span className="inline-flex items-center rounded-md bg-white/[0.06] border border-white/10 px-2 py-0.5 text-[10px] font-mono text-neutral-400 shrink-0">
                <span>Preview mode</span>
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 hidden sm:block truncate">
              {template.demoNotice}
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={template.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors duration-150 px-2 py-1"
            title="Open standalone in new window"
          >
            <span>Full window</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setIsOrderModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#E44C1F] px-4 sm:px-5 py-2 text-xs font-semibold text-white hover:bg-[#eb5a2f] transition-colors duration-150 cursor-pointer"
          >
            <span>Customize and order ({template.currency}{template.price})</span>
          </button>
        </div>
      </header>

      {/* Notice Banner */}
      <div className="bg-neutral-900 border-b border-white/5 px-4 py-1.5 text-center text-[11px] text-neutral-400 flex items-center justify-center gap-1.5 shrink-0">
        <ShieldAlert className="h-3.5 w-3.5 text-amber-400 shrink-0" />
        <span>
          Preview Notice: This is a working demo template. When you order, all names, text, music, and optional photos are customized for your recipient.
        </span>
      </div>

      {/* Iframe Viewport */}
      <div className="relative flex-1 w-full bg-[#0a0a0c] overflow-hidden">
        <iframe
          src={template.demoUrl}
          title={`${template.name} Demo Preview`}
          className="w-full h-full border-0"
          allow="autoplay; fullscreen"
        />
      </div>

      {/* Customization Modal */}
      <TemplateOrderModal
        template={template}
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />
    </div>
  );
}
