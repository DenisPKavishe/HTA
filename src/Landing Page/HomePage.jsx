import AboutUs from "./about us/AboutUs";
import Accommodation from "./accomodation/Accomodation";
import Blog from "./Blog/Blog";
import FloatingButtons from "./FloatingButtons/FloatingButton";
import Footer from "./Footer/Footer";
import Gallery from "./Gallery/Gallery";
import Hero from "./hero/Hero";
import Hiking from "./hiking/Hiking";
import Navbar from "./navbar/Navbar";
import SafariPackages from "./safari Package/SafariPackage";
import Zanzibar from "./zanzibar/ZanzibarPackage";

export default function HomePage(){
    return(
        <>
            <Navbar />
            <Hero />
            <AboutUs />
            <SafariPackages />
            <Hiking />
            <Zanzibar />
            <Accommodation />
            <Gallery />
            <Blog />
            <FloatingButtons />
            <Footer />
        </>
    );
}