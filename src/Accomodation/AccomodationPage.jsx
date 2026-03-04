import FloatingButtons from "../Landing Page/FloatingButtons/FloatingButton";
import Footer from "../Landing Page/Footer/Footer";
import AccommodationHero from "./AccomodationHero/Hero";
import AuthenticAirbnbs from "./AirBNB/Airbnb";
import ServicedApartments from "./Appartment/Appartment";
import LuxuryHotels from "./LuxuryHotel/Luxuryhotels";

export default function AccomodationPage(){
    return(
        <>
        <AccommodationHero />
        <LuxuryHotels />
        <AuthenticAirbnbs />
        <ServicedApartments />
        <FloatingButtons />
        <Footer />
        </>
    );
}