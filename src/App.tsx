import { BrowserRouter, Routes, Route } from "react-router"
import Home from "./pages/Home"
import About from "./pages/About"
import News from './pages/News'
import Services from "./pages/Services"
import ScrollToTop from "./components/ScrollToTop"
import NewsPage from "./pages/NewsPage"

export default function App() {
	return (
		<BrowserRouter>
			<ScrollToTop />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
				<Route path="/news" element={<News />} />
				<Route path="/news/:slug" element={<NewsPage />} />
				<Route path="/services" element={<Services />} />
			</Routes>
		</BrowserRouter>
	)
}
