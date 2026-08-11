import styles from "./Hero.module.css"
import { blogs } from "../../assets/blogs/news"
import { Link } from "react-router"

export default function Hero() {
	const latestNews = blogs[0]

	return (
		<div className={styles.hero}>
			<div className={styles.heading}>
				<p className={styles.pageHeader}>Newsroom</p>
				<p className={styles.headerDesc}>Stay ahead with updates on our latest work and company announcements.</p>
			</div>

			<Link to={`/news/${latestNews.slug}`} className={styles.latestNews}>
				<div className={styles.thumbnail}>
					<img src={latestNews.thumbnail} alt={latestNews.title} />
				</div>

				<div className={styles.content}>
					<div>
						<p className={styles.date}>{latestNews.date}</p>
					</div>

					<div>
						<p className={styles.title}>{latestNews.title}</p>
						<p className={styles.contentPreview}>{latestNews.content}</p>
					</div>

					<div>
						<p className={styles.minRead}>{latestNews.minRead}</p>
					</div>
				</div>
			</Link>
		</div>
	)
}
