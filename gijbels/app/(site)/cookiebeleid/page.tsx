import type { Metadata } from "next";
import CookiePolicy from "@/components/CookiePolicy";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookiebeleid | Bakkerij Gijbels",
  description: "Welke cookies de website van Bakkerij Gijbels gebruikt, waarvoor, en hoe u uw keuze op elk moment wijzigt.",
};

export default function Cookiebeleid() {
  return (
    <LegalPage title="Cookiebeleid" updated="november 2026">
      <CookiePolicy recaptcha googleMaps email="info@bakkerijgijbels.be" />
    </LegalPage>
  );
}
