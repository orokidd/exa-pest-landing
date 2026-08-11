import styles from "./Hero.module.css"

export default function Hero({ title, date, minRead, thumbnail }: { title: string; date: string; minRead: string; thumbnail: string }) {
	return (
		<div className={styles.hero}>
			<div className={styles.divider}></div>

			<div className={styles.main}>
				<div className={styles.backButton}>
					<button>BACK TO ARTICLES</button>
				</div>

				<div className={styles.content}>
					<div className={styles.contentHeader}>
						<img src={thumbnail} alt={title} />
					</div>

					<div className={styles.contentTitle}>
						<h1>{title}</h1>
						<div className={styles.contentMeta}>
							<p>{date}</p>
							<p>{minRead}</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
