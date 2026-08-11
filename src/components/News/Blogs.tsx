import { useState } from "react"
import styles from "./Blogs.module.css"
import { blogs } from "../../assets/blogs/news"
import { Link } from "react-router";

function BlogCard({ title, thumbnail, date, minRead, index, slug }: { title: string; thumbnail: string; date: string; minRead: string; index: number; slug: string }) {
	return (
		<Link to={`/news/${slug}`} key={index} className={styles.card}>
			<div className={styles.thumbnail}>
				<div className={styles.imageWrapper}>
					<img src={thumbnail} alt="" />
				</div>
			</div>

			<div className={styles.details}>
				<div className={styles.detailsHeading}>
					<p>{title}</p>
				</div>

				<div className={styles.detailsFooter}>
					<p>{date}</p>
					<p>{minRead}</p>
				</div>
			</div>
		</Link>
	)
}

export default function Blogs() {
	const rest = blogs.slice(1)
	const [visibleCount, setVisibleCount] = useState(4)

	const visibleBlogs = rest.slice(0, visibleCount)
	const hasMore = visibleCount < rest.length

	const handleShowMore = () => {
		setVisibleCount((prev) => prev + 4)
	}

	return (
		<div className={styles.blogsContainer}>
			<div className={styles.blogsHeading}>
				<p>Articles</p>
				<p className={styles.blogsCount}>{blogs.length}</p>
			</div>

			<div className={styles.cardsContainer}>
				{visibleBlogs.map((item, index) => (
					<BlogCard key={index} title={item.title} thumbnail={item.thumbnail} date={item.date} minRead={item.minRead} index={index} slug={item.slug} />
				))}
			</div>

			{hasMore && (
				<div className={styles.showMoreContainer}>
					<button className={styles.showMoreButton} onClick={handleShowMore}>
						LOAD MORE ARTICLES
					</button>
				</div>
			)}
		</div>
	)
}
