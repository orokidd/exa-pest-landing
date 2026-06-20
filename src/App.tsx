import "./App.css"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import How from "./components/How"
import WhyUs from "./components/WhyUs"

function App() {
	return (
		<>
			<Navbar />
			<Hero />
      		<Services />
			<How />
			<WhyUs />
		</>
	)
}

export default App
