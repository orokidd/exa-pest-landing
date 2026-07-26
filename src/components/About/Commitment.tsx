import styles from "./Commitment.module.css"

export default function Commitment() {
	return (
		<div className={styles.container}>
			<div className={styles.contentWrapper}>
				<div className={styles.content}>
					<h1 className={styles.itemHeader}>Our Commitment to You</h1>
					<p className={styles.itemDesc}>
						We take pride in delivering comprehensive pest control services, utilizing industry-leading techniques to design customized treatment plans that perfectly meet the expectations of both our
						residential and commercial clients. When you choose Exa Pest, you are choosing a partner who will treat your property with the same respect and urgency as we would our own.
					</p>
				</div>
			</div>
		</div>
	)
}
