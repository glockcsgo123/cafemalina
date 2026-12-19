"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CallButton } from "@/components/CallButton";
import { CookieBanner } from "@/components/CookieBanner";
import { MobileNav } from "@/components/layout/MobileNav";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const isGuestMenu = usePathname() === "/guest-menu";

  if (isGuestMenu) return <>{children}</>;

  return (
    <>
      <Header />
      {children}
      <Footer />
      <CallButton />
      <CookieBanner />
      <MobileNav />
    </>
  );
}
