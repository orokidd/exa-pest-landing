import "./App.css"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import How from "./components/How"
import WhyUs from "./components/WhyUs"
import Clients from "./components/Clients"
import Transition from "./components/Transition"
import Faq from "./components/Faq"
import Reviews from "./components/Reviews"
import Blogs from "./components/Blogs"
import Footer from "./components/Footer"
import FooterEnd from "./components/FooterEnd"
import MobileNav from "./components/MobileNav"
import Introduction from "./components/Introduction"
import { useState } from "react"

function App() {
	const [isMenuOpen, setIsMenuOpen] = useState(false)

	return (
		<>
			<MobileNav isOpen={isMenuOpen} closeMenu={() => setIsMenuOpen(false)} />
			<Navbar openMenu={() => setIsMenuOpen(true)} closeMenu={() => setIsMenuOpen(false)} isOpen={isMenuOpen}/>
			<Hero />
			<Introduction />
			<Services />
			<How />
			<WhyUs />
			<Transition />
			{/* <Clients /> */}
			<Reviews />
			<Faq />
			<Blogs />
			<Footer />
			<FooterEnd />
		</>
	)
}

export default App
