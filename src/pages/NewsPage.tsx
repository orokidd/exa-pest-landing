import { useParams } from "react-router-dom"
import { blogs } from "../assets/blogs/news"

import Navbar from "../components/Navbar"
import MobileNav from "../components/MobileNav"
import Footer from "../components/Footer"
import FooterEnd from "../components/FooterEnd"
import Hero from "../components/NewsPage/Hero"

export default function NewsPage() {
	const { slug } = useParams()

	const blog = blogs.find((blog) => blog.slug === slug)

	if (!blog) {
		return <h1>Blog not found</h1>
	}

	return (
		<div>
			<MobileNav />
			<Navbar />
            <Hero title={blog.title} date={blog.date} />
			<Footer />
			<FooterEnd />
		</div>
	)
}
