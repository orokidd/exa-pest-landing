import { BrowserRouter, Routes, Route } from "react-router"
import Home from "./pages/Home"
import About from "./pages/About"
import News from './pages/News'
import Services from "./pages/Services"
import ScrollToTop from "./components/ScrollToTop"

export default function App() {
	return (
		<BrowserRouter>
			<ScrollToTop />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
				<Route path="/news" element={<News />} />
				<Route path="/services" element={<Services />} />
			</Routes>
		</BrowserRouter>
	)
}
