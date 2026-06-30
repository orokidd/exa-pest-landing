import companyLogo from "../assets/exa-logo.png"
import styles from "./Navbar.module.css"
import { NavMenu } from '../assets/icons.jsx'

export default function Navbar() {
	return (
		<div className={styles.navWrapper}>
			<nav className={styles.navbar}>
				<div className="nav-logo">
					<img src={companyLogo} className={styles.navLogoImg} alt="Exa Pest Logo" />
				</div>
				<div className={styles.navLinks}>
					<p>Services</p>
					<p>About Us</p>
					<p>News</p>
				</div>
				<div className={styles.contactLink}>
					<button>Contact Us</button>
				</div>

				<div className={styles.menuIcon}>
					<NavMenu />
				</div>
			</nav>
		</div>
	)
}
