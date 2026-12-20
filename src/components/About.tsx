import { Link } from "@tanstack/react-router";
import { Reveal, SectionLabel } from "@/components/ui";

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-[#0c0d0f] text-white py-16 md:py-24 border-t border-white/[0.08]"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <SectionLabel>About the studio</SectionLabel>
        </Reveal>

        {/* Section Headline */}
        <div className="mt-3 max-w-3xl">
          <h2
            id="about-heading"
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]"
          >
            Crafted with precision.{" "}
            <span className="text-[#E44C1F]">Built to perform</span>
          </h2>
        </div>

        {/* Core Studio Story Grid */}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-lg leading-relaxed text-neutral-400">
              Most web projects stall because of agency bloat—endless meetings, layers of intermediaries, and long delays waiting for junior teams to tweak generic templates.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-neutral-400">
              CodeWithAbby operates on a simpler model: <strong className="text-white font-medium">direct founder engineering</strong>. You work directly with Syed Abbas Ali, the engineer building your platform in React, Next.js, and Tailwind CSS.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="luxury-btn-secondary cursor-pointer"
              >
                <span>Read studio story</span>
                <span className="btn-arr">→</span>
              </Link>
              <Link
                to="/team"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-white transition-colors px-3 py-2"
              >
                <span>Meet Syed Abbas Ali</span>
                <span>→</span>
              </Link>
              <Link
                to="/industries"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-white transition-colors px-3 py-2"
              >
                <span>Industries we serve</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Right Feature Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#141518] p-6 sm:p-7 space-y-5">
              <div className="border-b border-white/[0.08] pb-3.5">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#E44C1F]">
                  Studio principles
                </span>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#E44C1F] font-semibold mt-0.5">01</span>
                  <div>
                    <h3 className="font-semibold text-white">Direct founder oversight</h3>
                    <p className="text-neutral-400 text-xs leading-relaxed mt-1">No account managers or telephone games. You collaborate directly with the builder.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#E44C1F] font-semibold mt-0.5">02</span>
                  <div>
                    <h3 className="font-semibold text-white">Custom architecture</h3>
                    <p className="text-neutral-400 text-xs leading-relaxed mt-1">Bespoke, maintainable codebases with 100% intellectual property ownership.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#E44C1F] font-semibold mt-0.5">03</span>
                  <div>
                    <h3 className="font-semibold text-white">Fast turnaround</h3>
                    <p className="text-neutral-400 text-xs leading-relaxed mt-1">Direct communication means launches happen within days, not months.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#E44C1F] font-semibold mt-0.5">04</span>
                  <div>
                    <h3 className="font-semibold text-white">Sub-second performance</h3>
                    <p className="text-neutral-400 text-xs leading-relaxed mt-1">Fast page loads and smooth interactions across mobile and desktop devices.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
