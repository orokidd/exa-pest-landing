import styles from "./Blogs.module.css"
import { blogs } from '../../assets/blogs/news'

function BlogCard({ title, thumbnail, date, minRead, index }: { title: string; thumbnail: string; date: string; minRead: string; index: number }) {
	return (
		<div key={index} className={styles.card}>
			<div className={styles.thumbnail}>
				<img src={thumbnail} alt="" />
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
	return (
		<div className={styles.blogsContainer}>
			<div className={styles.blogsHeading}>
				<div className={styles.headingLeft}>
					<p className={styles.text1}>Explore our blogs</p>
				</div>

				<div className={styles.headingRight}>
					<p className={styles.text2}>Explore stories, insights, and news from the team at Exa Pest Control— industry trends, and the thinking that drives our work.</p>
					<p className={styles.text3}>View all blogs</p>
				</div>
			</div>

			<div className={styles.cardsContainer}>
				{blogs.slice(0, 4).map((item, index) => (
					<BlogCard title={item.title} thumbnail={item.thumbnail} date={item.date} minRead={item.minRead} index={index} />
				))}
			</div>
		</div>
	)
}
