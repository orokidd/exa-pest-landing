import Navbar from "../components/Navbar"
import MobileNav from "../components/MobileNav"
import Hero from "../components/About/Hero"
import What from "../components/About/What"
import History from "../components/About/History"
import Values from "../components/About/Values"
import Footer from "../components/Footer"
import FooterEnd from "../components/FooterEnd"
import Clients from "../components/About/Clients"
import Commitment from "../components/About/Commitment"

export default function About() {
	return (
		<>
			<MobileNav />
			<Navbar />
			<Hero />
			<What />
			<History />
			<Values />
			<Clients />
			<Commitment />
			<Footer />
			<FooterEnd />
		</>
	)
}
