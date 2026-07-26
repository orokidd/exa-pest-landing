import styles from "./Hero.module.css"
import image from '../../assets/img19.jpeg'
import { ArrowDown } from "../../assets/icons"

export default function Hero() {
	return (
		<div className={styles.hero}>
			<div className={styles.heading}>
				<p className={styles.aboutText}>Services</p>
				<p className={styles.exaText}>Exa Pest Control</p>
			</div>

			<div className={styles.transition}>
				<div className={styles.downButton}>
                    <ArrowDown />
                </div>

				<p>We aim to give our customers complete protection of their health and home</p>
			</div>

            <div className={styles.bottomImage}>
                <img src={image} alt="Man fogging" />
            </div>
		</div>
	)
}
