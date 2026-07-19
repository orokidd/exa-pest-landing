import styles from "./Blogs.module.css"
import { blogs } from "../../assets/blogs/news"

function BlogCard({ title, thumbnail, date, minRead, index }: { title: string; thumbnail: string; date: string; minRead: string; index: number }) {
	return (
		<div key={index} className={styles.card}>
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
		</div>
	)
}

export default function Blogs() {
	const rest = blogs.slice(1)

	return (
		<div className={styles.blogsContainer}>
			<div className={styles.blogsHeading}>
				<p>Articles</p>
				<p className={styles.blogsCount}>{blogs.length}</p>
			</div>

			<div className={styles.cardsContainer}>
				{rest.slice(0, 4).map((item, index) => (
					<BlogCard title={item.title} thumbnail={item.thumbnail} date={item.date} minRead={item.minRead} index={index} />
				))}
			</div>
		</div>
	)
}
