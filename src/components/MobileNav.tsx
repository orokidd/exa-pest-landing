import styles from "./MobileNav.module.css"
import { useNavbar } from "../state/NavbarContext"

export default function MobileNav() {
	const { isMenuOpen, closeMenu } = useNavbar()

	return (
		<div className={`${styles.mobileNav} ${isMenuOpen ? styles.open : ""}`} onClick={closeMenu}>
			<div className={styles.mobileNavLinks} onClick={(e) => e.stopPropagation()}>
				<a href="#services">Services</a>
				<a href="#about">About</a>
				<a href="#news">News</a>
				<a href="#contact">Contact</a>
			</div>
		</div>
	)
}
