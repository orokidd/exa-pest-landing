import styles from "./MobileNav.module.css"
import { useNavbar } from "../state/NavbarContext"
import { NavLink } from "react-router"

export default function MobileNav() {
	const { isMenuOpen, closeMenu } = useNavbar()

	return (
		<div className={`${styles.mobileNav} ${isMenuOpen ? styles.open : ""}`} onClick={closeMenu}>
			<div className={styles.mobileNavLinks} onClick={(e) => e.stopPropagation()}>
				<NavLink to="/services" onClick={closeMenu}>
					Services
				</NavLink>

				<NavLink to="/about" onClick={closeMenu}>
					About Us
				</NavLink>

				<NavLink to="/news" onClick={closeMenu}>
					News
				</NavLink>
				
				<NavLink to="/contact" onClick={closeMenu}>
					Contact
				</NavLink>
			</div>
		</div>
	)
}
