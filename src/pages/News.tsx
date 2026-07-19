import Navbar from "../components/Navbar"
import MobileNav from "../components/MobileNav"
import Hero from '../components/News/Hero'
import Footer from "../components/Footer"
import FooterEnd from "../components/FooterEnd"
import Blogs from "../components/News/Blogs"

export default function News() {
    return (
        <div>
            <MobileNav />
            <Navbar />
            <Hero />
            <Blogs />
            <Footer />
            <FooterEnd />
        </div>
    )
}
