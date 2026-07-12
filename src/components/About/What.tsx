import styles from "./What.module.css"

export default function What() {
	return (
		<div className={styles.container}>
			<div className={styles.title}>
				<p>What we do</p>
			</div>

			<div className={styles.description}>
				<p>At Exapest, we combine decades of experience with advanced, eco-friendly treatments to provide a comprehensive inspection, elimination, and prevention of pests from your home or business.</p>
			</div>
		</div>
	)
}
