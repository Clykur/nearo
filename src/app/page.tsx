import React from "react";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { SmoothScrollDriver } from "@/components/SmoothScrollDriver";
import { NearoCanvas } from "@/components/Scene/NearoCanvas";
import { ExperienceStages } from "@/components/Stages/ExperienceStages";
import { HowItWorks } from "@/components/HowItWorks";
import { PilotGoals } from "@/components/PilotGoals";
import { RoadmapTimeline } from "@/components/RoadmapTimeline";
import { BengaluruLaunch } from "@/components/BengaluruLaunch";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <SmoothScrollDriver />
      <NearoCanvas />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
        style={{
          backgroundColor: "var(--accent)",
          color: "var(--accent-fg)",
        }}
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="relative">
        {/* Scroll-driven 3D Stage beats */}
        <ExperienceStages />

        {/* Closing flow above footer */}
        <HowItWorks />
        <PilotGoals />
        <RoadmapTimeline />
        <BengaluruLaunch />
        <FaqAccordion />
        <FinalCta />
      </main>

      <Footer />
    </>
  );
}
