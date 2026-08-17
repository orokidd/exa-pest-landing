import styles from "./Content.module.css"

export default function Content({ content }: { content: string }) {
	return (
		<div className={styles.content}>
			<div className={styles.author}>
				<p>EXA PEST CONTROL</p>
				<p>AUTHOR</p>
			</div>

			<div className={styles.contentBody}>
				<p>{content}</p>
			</div>
		</div>
	)
}
