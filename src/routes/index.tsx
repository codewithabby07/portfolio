import { createFileRoute } from "@tanstack/react-router";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { WhatWeDo } from "@/components/WhatWeDo";
import { About } from "@/components/About";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Seo } from "@/components/Seo";
import { site } from "@/data/site";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: site.title },
      { name: "description", content: site.description },
      {
        name: "keywords",
        content:
          "medical website development, medical store website, pharmacy website design, clinic website developer, hospital website design India, business website development, digital QR menu, CodeWithAbby",
      },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.description },
      { property: "og:url", content: `${site.url}/` },
      { property: "og:image", content: `${site.url}/images/og.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: site.title },
      { name: "twitter:description", content: site.description },
      { name: "twitter:image", content: `${site.url}/images/og.jpg` },
    ],
    links: [{ rel: "canonical", href: `${site.url}/` }],
  }),
});

function Home() {
  return (
    <>
      <Seo />
      <ScrollProgress />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        {/* 1. Studio Hero with 3D Living World Backdrop */}
        <Hero />
        {/* 2. What We Build & Engineering Capabilities */}
        <WhatWeDo />
        {/* 3. Selected Agency Work (Grid & Optional 3D Archive) */}
        <Work />
        {/* 4. Studio Methodology */}
        <Process />
        {/* 5. Direct Founder Studio Positioning */}
        <About />
        {/* 6. Frequently Asked Questions */}
        <Faq />
        {/* 7. Final CTA Section */}
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
