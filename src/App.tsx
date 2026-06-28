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

function App() {
	return (
		<>
			<Navbar />
			<Hero />
			<Services />
			<How />
			<WhyUs />
			<Transition />
			<Clients />
			<Reviews />
			<Faq />
			<Blogs />
			<Footer />
			<FooterEnd />
		</>
	)
}

export default App
