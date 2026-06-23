import "./App.css"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import How from "./components/How"
import WhyUs from "./components/WhyUs"
import Clients from "./components/Clients"
import Transition from "./components/Transition"
import Faq from "./components/Faq"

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
			<Faq />
		</>
	)
}

export default App
