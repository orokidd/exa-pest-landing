import "../App.css"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Services from "../components/Services"
import How from "../components/How"
import WhyUs from "../components/WhyUs"
import Transition from "../components/Transition"
import Faq from "../components/Faq"
import Reviews from "../components/Reviews"
import Blogs from "../components/Blogs"
import Footer from "../components/Footer"
import FooterEnd from "../components/FooterEnd"
import MobileNav from "../components/MobileNav"
import Introduction from "../components/Introduction"

export default function Home() {

    return (
        <>
            <MobileNav />
            <Navbar />
            <Hero />
            <Introduction />
            <Services />
            <How />
            <WhyUs />
            <Transition />
            <Reviews />
            <Faq />
            <Blogs />
            <Footer />
            <FooterEnd />
        </>
    )
}
