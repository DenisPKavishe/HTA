import FloatingButtons from "../Landing Page/FloatingButtons/FloatingButton";
import Footer from "../Landing Page/Footer/Footer";
import PrivacyContent from "./PrivacyContent/PrivacyContent";
import PrivacyCTA from "./PrivacyCTA/CTA";
import PrivacyHero from "./PrivacyHero/Hero";

export default function PrivacyPage() {
  return (
    <>
      <PrivacyHero />
      <main className="min-h-screen">
        <PrivacyContent />
        <PrivacyCTA />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}