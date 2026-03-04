import FloatingButtons from "../Landing Page/FloatingButtons/FloatingButton";
import Footer from "../Landing Page/Footer/Footer";
import TermsHero from "./Hero/TermsHero";
import TermsContent from "./TermsContent/TermsContent";

export default function TermsPage() {
  return (
    <>
      <TermsHero />
      <main className="max-w-4xl mx-auto px-4 py-16">
        <TermsContent />
      </main>
      <FloatingButtons />
      <Footer />
    </>
  );
}