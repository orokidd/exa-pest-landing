import { useParams } from "react-router-dom"
import { blogs } from "../assets/blogs/news"

import Navbar from "../components/Navbar"
import MobileNav from "../components/MobileNav"
import Footer from "../components/Footer"
import FooterEnd from "../components/FooterEnd"
import Hero from "../components/NewsPage/Hero"
import Content from "../components/NewsPage/Content"

export default function NewsPage() {
	const { slug } = useParams()

	const blog = blogs.find((blog) => blog.slug === slug)

	if (!blog) {
		return <h1>Blog not found</h1>
	}

	return (
		<>
			<MobileNav />
			<Navbar />
			<Hero title={blog.title} date={blog.date} minRead={blog.minRead} thumbnail={blog.thumbnail} />
            <Content content={blog.content} />
			<Footer />
			<FooterEnd />
		</>
	)
}
