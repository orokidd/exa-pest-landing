import styles from "./Introduction.module.css"

import img1 from "../../assets/img18.jpeg"
import img2 from "../../assets/img9.jpeg"
import img3 from "../../assets/img21.jpeg"

export default function Introduction() {
	return (
		<div className={styles.introduction}>
			<div className={styles.texts}>
				<p className={styles.firstDescription}>
					We are a professional pest control company that provides effective and safe pest control solutions for <span className={styles.italicText}>residential</span> and{" "}
					<span className={styles.italicText}>commercial properties</span>.
				</p>

				<p className={styles.secondDescription}>
					Backed by years of hands-on industry experience, our team of experienced technicians is dedicated to delivering high-quality services that meet the unique needs of our clients.
				</p>
			</div>

			<div className={styles.images}>
				<div className={styles.imageContainer}>
					<img src={img1} alt="pest control" />
				</div>
				<div className={styles.imageContainer}>
					<img src={img2} alt="pest control" />
				</div>
				<div className={styles.imageContainer}>
					<img src={img3} alt="pest control" />
				</div>
			</div>
		</div>
	)
}
