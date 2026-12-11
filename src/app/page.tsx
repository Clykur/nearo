import React from "react";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { SmoothScrollDriver } from "@/components/SmoothScrollDriver";
import { NearoCanvasLoader } from "@/components/Scene/NearoCanvasLoader";
import { ExperienceStages } from "@/components/Stages/ExperienceStages";
import { HowItWorks } from "@/components/HowItWorks";
import { RoadmapTimeline } from "@/components/RoadmapTimeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { PageAnalytics } from "@/components/PageAnalytics";
import { FAQS } from "@/config/data";

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageAnalytics />
      <Preloader />
      <SmoothScrollDriver />
      <NearoCanvasLoader />

      <Navbar />

      <main id="main-content" className="relative">
        {/* Scroll-driven 3D Stage beats */}
        <ExperienceStages />

        {/* Closing flow above footer */}
        <HowItWorks />
        <RoadmapTimeline />
        <FaqAccordion />
        <FinalCta />
      </main>

      <Footer />
    </>
  );
}
