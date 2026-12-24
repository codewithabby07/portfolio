import { Link } from "@tanstack/react-router";
import { Reveal, SectionLabel } from "@/components/ui";

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-[#FAF8F5] text-neutral-900 py-16 md:py-24 border-t border-neutral-200/80"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <SectionLabel className="text-neutral-500">About the studio</SectionLabel>
        </Reveal>

        {/* Section Headline */}
        <div className="mt-3 max-w-3xl">
          <h2
            id="about-heading"
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 leading-[1.1]"
          >
            Crafted with precision.{" "}
            <span className="font-editorial-serif italic font-normal text-[#E44C1F]">
              Built to perform
            </span>
          </h2>
        </div>

        {/* Core Studio Story Grid */}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-lg leading-relaxed text-neutral-600">
              Most web projects stall because of agency bloat—endless meetings, layers of intermediaries, and long delays waiting for junior teams to adjust generic themes.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-neutral-600">
              CodeWithAbby operates on a simpler model: <strong className="text-neutral-950 font-semibold">direct founder engineering</strong>. You collaborate directly with Syed Abbas Ali—from layout typography and QR ordering logic right through live Vercel deployment.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-neutral-950 px-7 py-3.5 text-xs font-semibold text-white hover:bg-[#E44C1F] transition-colors cursor-pointer"
              >
                <span>Read studio story</span>
                <span className="btn-arr">→</span>
              </Link>
              <Link
                to="/team"
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-xs font-medium text-neutral-700 hover:border-neutral-300 hover:text-neutral-950 transition-colors"
              >
                <span>Meet Syed Abbas Ali</span>
                <span>→</span>
              </Link>
              <Link
                to="/industries"
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-xs font-medium text-neutral-700 hover:border-neutral-300 hover:text-neutral-950 transition-colors"
              >
                <span>Industries we serve</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Right Editorial Principle Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[28px] border border-neutral-200/85 bg-white p-6 sm:p-8 shadow-[0_12px_36px_-18px_rgba(17,24,39,0.08)] space-y-5">
              <div className="border-b border-neutral-100 pb-3.5 flex items-center justify-between">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#E44C1F]">
                  Studio principles
                </span>
                <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-medium text-neutral-500">
                  4 commitments
                </span>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#E44C1F] font-semibold mt-0.5">01</span>
                  <div>
                    <h3 className="font-semibold text-neutral-950">Direct founder oversight</h3>
                    <p className="text-neutral-600 text-xs leading-relaxed mt-1">No account managers or telephone games. You work directly with the builder.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#E44C1F] font-semibold mt-0.5">02</span>
                  <div>
                    <h3 className="font-semibold text-neutral-950">Custom architecture</h3>
                    <p className="text-neutral-600 text-xs leading-relaxed mt-1">Bespoke, maintainable codebases with 100% intellectual property ownership.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#E44C1F] font-semibold mt-0.5">03</span>
                  <div>
                    <h3 className="font-semibold text-neutral-950">Fast turnaround</h3>
                    <p className="text-neutral-600 text-xs leading-relaxed mt-1">Direct collaboration means launches happen in days, not drawn-out quarters.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#E44C1F] font-semibold mt-0.5">04</span>
                  <div>
                    <h3 className="font-semibold text-neutral-950">Sub-second performance</h3>
                    <p className="text-neutral-600 text-xs leading-relaxed mt-1">Fast page loads and smooth interactions across mobile and desktop devices.</p>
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
