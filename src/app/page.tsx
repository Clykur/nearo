import React from "react";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { SmoothScrollDriver } from "@/components/SmoothScrollDriver";
import { NearoCanvas } from "@/components/Scene/NearoCanvas";
import { ExperienceStages } from "@/components/Stages/ExperienceStages";
import { HowItWorks } from "@/components/HowItWorks";
import { RoadmapTimeline } from "@/components/RoadmapTimeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <SmoothScrollDriver />
      <NearoCanvas />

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
