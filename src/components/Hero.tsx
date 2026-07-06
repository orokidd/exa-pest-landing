import heroImg from "../assets/hero-img4.jpeg"
import styles from "./Hero.module.css"

export default function Hero() {
	return (
		<div className={styles.hero}>
			<div className="hero-image">
				<img src={heroImg} className={styles.heroImg} alt="Man Fogging Houses" />
			</div>

			<div className={styles.heroText}>
				<p className={styles.bigText}>We Eliminate Every Pest, Guaranteed</p>
				<p className={styles.smallText}>
					Professional pest control for homes and businesses.
					<br />
					Fast, safe, and guaranteed results.
				</p>

				
			</div>
			<div className={styles.heroButton}>
					<p>Get Free Inspection</p>
				</div>
		</div>
	)
}
