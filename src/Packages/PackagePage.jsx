import FloatingButtons from "../Landing Page/FloatingButtons/FloatingButton";
import Footer from "../Landing Page/Footer/Footer";
import Navbar from "../Landing Page/navbar/Navbar";
import PackageCTA from "./CTA/CTA";
import KilimanjaroPackages from "./KilimanjaroPackage/KilimanjaroPackage";
import PackageHero from "./packageHero/PackageHero";
import PricingFAQ from "./PriceFAQ/PriceFAQ";
import SafariPackages from "./SafariPackages/SafariPackages";
import ZanzibarPackages from "./ZanzibarPackage/ZanzibarPackage";

export default function PackagePage(){
    return(
        <>
            <Navbar />
            <div className="bg-sky-50">
                <PackageHero />
                <div className=" px-5">
                    <div className="mt-5">
                        <SafariPackages />
                        <KilimanjaroPackages />
                        <ZanzibarPackages />
                        <PricingFAQ />
                        <PackageCTA />
                        <FloatingButtons />
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}