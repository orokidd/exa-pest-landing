import Navbar from "../components/Navbar"
import MobileNav from "../components/MobileNav"
import Hero from "../components/Services/Hero"
import Footer from "../components/Footer"
import FooterEnd from "../components/FooterEnd"
import Service from "../components/Services/Services"

export default function Services() {
    return (
        <>
            <MobileNav />
            <Navbar />
            <Hero />
            <Service />
            <Footer />
            <FooterEnd />
        </>
    )
}
