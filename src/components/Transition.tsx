import styles from "./Transition.module.css"
import img1 from "../assets/img13.jpeg"

export default function Transition() {
	return (
		<div className={styles.mainWrapper}>
			<div className={styles.stack}>
				<div className={styles.textContainer}>
					<p>WE CLOSE</p>
					<p>THAT GAP</p>
				</div>

				<div className={styles.imageContainer}>
					<img src={img1} alt="" />
				</div>
			</div>

			<div className={styles.paragraph}>
				Your website is where ideal customers decide if you're worth their time. We take what makes you irreplaceable, shape the entire experience around it, and make sure they feel that before they
				read another word.
			</div>
		</div>
	)
}
