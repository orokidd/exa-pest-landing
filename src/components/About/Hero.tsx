import styles from "./Hero.module.css"
import image from '../../assets/img19.jpeg'
import { ArrowDown } from "../../assets/icons"

export default function Hero() {
	return (
		<div className={styles.hero}>
			<div className={styles.heading}>
				<p className={styles.aboutText}>About</p>
				<p className={styles.exaText}>Exa Pest Control</p>
			</div>

			<div className={styles.transition}>
				<div className={styles.downButton}>
                    <ArrowDown />
                </div>

				<p>At Exapest, we’re safeguarding your property with precision pest control.</p>
			</div>

            <div className={styles.bottomImage}>
                <img src={image} alt="Man fogging" />
            </div>
		</div>
	)
}
