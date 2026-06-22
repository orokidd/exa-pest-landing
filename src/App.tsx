import "./App.css"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import How from "./components/How"
import WhyUs from "./components/WhyUs"
import Clients from "./components/Clients"

function App() {
	return (
		<>
			<Navbar />
			<Hero />
      		<Services />
			<How />
			<WhyUs />
			<Clients />
		</>
	)
}

export default App
