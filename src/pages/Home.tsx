import "../App.css"
import Navbar from "../components/Navbar"
import Hero from "../components/Home/Hero"
import Services from "../components/Home/Services"
import How from "../components/Home/How"
import WhyUs from "../components/Home/WhyUs"
import Transition from "../components/Home/Transition"
import Faq from "../components/Home/Faq"
import Reviews from "../components/Home/Reviews"
import Blogs from "../components/Home/Blogs"
import Footer from "../components/Footer"
import FooterEnd from "../components/FooterEnd"
import MobileNav from "../components/MobileNav"
import Introduction from "../components/Home/Introduction"

export default function Home() {

    return (
        <div>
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
        </div>
    )
}
