import type { Metadata } from "next";
import CookiePolicy from "@/components/CookiePolicy";
import LegalPage from "@/components/LegalPage";
import { getContent } from "@/lib/cms";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Cookiebeleid | ${site.name}`,
  description: `Welke cookies de website van ${site.name} gebruikt, waarvoor, en hoe u uw keuze op elk moment wijzigt.`,
};

export default async function Cookiebeleid() {
  const c = await getContent();
  const email = site.shops.map((_, i) => c[`shop${i + 1}.email`]).find(Boolean);
  return (
    <LegalPage title="Cookiebeleid" updated="november 2026">
      <CookiePolicy googleMaps email={email} />
    </LegalPage>
  );
}
