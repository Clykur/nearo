import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BRAND } from "@/config/brand";
import { PROHIBITED_ITEMS } from "@/config/data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="container-nearo pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="max-w-3xl space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[14px]"
          style={{ color: "var(--accent-ink)" }}
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          Back to {BRAND.name}
        </Link>
        <div className="space-y-3">
          <h1 className="font-display text-[32px] font-medium tracking-[-0.02em]">
            Terms of Service
          </h1>
          <p className="text-[14px]" style={{ color: "var(--text-muted)" }}>
            Community &amp; listing standards for {BRAND.name}
          </p>
        </div>
        <div className="space-y-5 text-[15px] leading-[1.65]" style={{ color: "var(--text-secondary)" }}>
          <p>
            Every listing on {BRAND.name} must accurately declare one of five structured
            condition grades (Brand New, New With Tags, Like New, Good, or Fair) and
            genuine photographs of the product.
          </p>
          <p>
            At launch, transactions occur directly between buyer and seller at a safe
            public meeting spot after in-person inspection. Listings are free during the{" "}
            {BRAND.city} pilot.
          </p>
          <div className="space-y-2">
            <h2 className="text-[17px] font-medium" style={{ color: "var(--text-primary)" }}>
              Prohibited items
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              {PROHIBITED_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
