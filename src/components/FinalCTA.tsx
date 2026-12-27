import { useState, useRef, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Reveal, HandwrittenWord } from "@/components/ui";

export function FinalCTA() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  }

  return (
    <section
      id="cta"
      className="relative scroll-mt-24 bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-neutral-200"
      aria-labelledby="final-cta-heading"
    >
      <div className="mx-auto max-w-5xl relative">
        <Reveal>
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative z-10 rounded-3xl bg-[#FAFAFA] border border-neutral-200 p-8 sm:p-14 md:p-16 text-center text-neutral-950 overflow-hidden transition-colors duration-300 hover:border-neutral-300"
          >
            {/* Subtle cursor spotlight */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: isHovered ? 1 : 0.4,
                background: `radial-gradient(500px circle at ${mousePos.x}% ${mousePos.y}%, rgba(228, 76, 31, 0.06), rgba(0, 0, 0, 0.02) 45%, transparent 75%)`,
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
              {/* Section Headline */}
              <h2
                id="final-cta-heading"
                className="font-display text-[clamp(2rem,4.8vw,3.8rem)] font-bold tracking-tight text-neutral-950 leading-[1.08] select-none"
              >
                <span>Ready to get your site</span>
                <br />
                <HandwrittenWord variant="swoosh" color="#E44C1F" className="mt-1 sm:mt-2">
                  <span
                    className="font-serif italic font-semibold text-[#E44C1F] inline-block"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    built properly.
                  </span>
                </HandwrittenWord>
              </h2>

              {/* Supporting text */}
              <p className="mt-6 text-sm sm:text-base text-neutral-600 font-normal leading-relaxed max-w-lg">
                Tell us what you're building and when you need it. Direct founder collaboration with Syed Abbas Ali with clear scope, transparent pricing, and fast turnaround.
              </p>

              {/* Calm Single Founder Attribution Pill */}
              <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-neutral-200 bg-white pl-1.5 pr-4 py-1.5">
                <img
                  src="/images/portrait.jpg"
                  alt="Syed Abbas Ali"
                  className="h-8 w-8 rounded-full object-cover"
                />
                <span className="text-xs text-neutral-700">
                  <strong className="font-medium text-neutral-950">Syed Abbas Ali</strong>, Founder &amp; Lead Developer
                </span>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#E44C1F] px-8 py-3.5 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#d64218]"
                >
                  <span>Start a project</span>
                  <span className="btn-arr transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>

                <a
                  href="https://wa.me/917055859219"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-2.5 rounded-full border border-neutral-300 bg-white px-7 py-3.5 text-xs sm:text-sm font-semibold text-neutral-900 transition-colors duration-150 hover:bg-neutral-950 hover:text-white hover:border-neutral-950"
                >
                  <span>Chat on WhatsApp</span>
                  <span className="btn-arr text-emerald-600 group-hover:text-emerald-400 transition-colors duration-150 font-bold">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
