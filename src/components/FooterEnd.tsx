import styles from "./FooterEnd.module.css"
import logoWhite from "../assets/exa-logo-white.png"

export default function FooterEnd() {
	return (
		<div className={styles.footerEnd}>
			<div className={styles.left}>
				<div className={styles.logo}>
					<img src={logoWhite} alt="" />
				</div>

				<div>
					<p>CV. TEKNIK PRATAMA</p>
					<p>© 2026 All rights reserved.</p>
				</div>
			</div>

			<div className={styles.middle}>
				<h2 className={styles.heading}>Navigations</h2>
				<p>Services</p>
				<p>About Us</p>
				<p>News</p>
				<p>Contact Us</p>
			</div>

			<div className={styles.right}>
				<h2 className={styles.heading}>Legal</h2>
				<p>Terms and Conditions</p>
				<p>Cookie Declaration</p>
				<p>Privacy Policy</p>
			</div>
		</div>
	)
}
