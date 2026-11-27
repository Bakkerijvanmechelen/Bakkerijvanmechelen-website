import type { Metadata } from "next";
import CookiePolicy from "@/components/CookiePolicy";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookiebeleid | Bakkerij Van Mechelen",
  description: "Welke cookies de website van Bakkerij Van Mechelen gebruikt, waarvoor, en hoe u uw keuze op elk moment wijzigt.",
};

export default async function Cookiebeleid() {
  return (
    <LegalPage title="Cookiebeleid" updated="november 2026">
      <CookiePolicy recaptcha zas analyticsId="G-B9X1NSXM05" />
    </LegalPage>
  );
}
