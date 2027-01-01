import type { ReactNode } from "react";
import SiteHeader from "@/components/landing/SiteHeader";
import FooterSection from "@/components/landing/FooterSection";
import { StickyBuyBar } from "@/components/landing/StickyBuyBar";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="overflow-hidden pt-16">{children}</main>
      <FooterSection />
      <StickyBuyBar />
    </>
  );
}
