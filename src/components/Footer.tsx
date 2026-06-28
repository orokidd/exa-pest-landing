import styles from "./Footer.module.css"
import logo from "../assets/exa-logo2.png"

export default function Footer() {
	return (
		<div className={styles.footer}>
			<div className={styles.logo}>
				<img src={logo} alt="" />
			</div>

			<div className={styles.footerMain}>
				<div className={styles.left}>
					<p>Are you ready to be Pest-Free?</p>
					<p>Book your free inspection today — no obligation, no hassle.</p>
				</div>

				<div className={styles.middle}>
					<div className={styles.phone}>
						<p className={styles.heading}>Call Us</p>
						<p>+62 853 8771 1288</p>
					</div>

					<div className={styles.email}>
						<p className={styles.heading}>Email</p>
						<p>exapest@gmail.com</p>
					</div>

					<div className={styles.address}>
						<p className={styles.heading}>Jl. Padat Karya RT. 20 NO. 07 Kec. Balikpapan Utara Kel. Batu Ampar</p>
					</div>
				</div>

				<div className={styles.right}>
					<div className={styles.socials}>
						<p className={styles.heading}>Follow us</p>
						<p className={styles.socialLink}>Instagram</p>
						<p className={styles.socialLink}>LinkedIn</p>
						<p className={styles.socialLink}>Facebook</p>
						<p className={styles.socialLink}>X</p>
					</div>
				</div>
			</div>
		</div>
	)
}
