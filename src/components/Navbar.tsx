import companyLogo from "../assets/exa-logo.png"
import styles from "./Navbar.module.css"
import { NavMenu, NavClose } from "../assets/icons.tsx"
import { useEffect, useRef, useState } from "react"
import { NavLink } from "react-router"
import { useNavbar } from "../state/NavbarContext.tsx"

export default function Navbar() {
	const { isMenuOpen, openMenu, closeMenu } = useNavbar()
	const [hidden, setHidden] = useState(false)
	const lastScrollY = useRef(0)

	const handleMenuClick = () => {
		if (isMenuOpen) {
			closeMenu()
		} else {
			openMenu()
		}
	}

	useEffect(() => {
		const handleScroll = () => {
			const currentScrollY = window.scrollY

			// Always show near the top
			if (currentScrollY < 100) {
				setHidden(false)
			} else if (currentScrollY > lastScrollY.current) {
				// Scrolling down
				setHidden(true)
			} else {
				// Scrolling up
				setHidden(false)
			}

			lastScrollY.current = currentScrollY
		}

		window.addEventListener("scroll", handleScroll)

		return () => window.removeEventListener("scroll", handleScroll)
	}, [])

	return (
		<div className={styles.navWrapper}>
			<nav className={`${styles.navbar} ${hidden ? styles.hidden : ""}`}>
				<div className="nav-logo">
					<NavLink to="/">
						<img src={companyLogo} className={styles.navLogoImg} alt="Exa Pest Logo" />
					</NavLink>
				</div>
				<div className={styles.navLinks}>
					<NavLink to="/services">Services</NavLink>
					<NavLink to="/about">About Us</NavLink>
					<NavLink to="/news">News</NavLink>
				</div>
				<div className={styles.contactLink}>
					<button>Contact Us</button>
				</div>

				<div className={styles.menuIcon} onClick={handleMenuClick}>
					{isMenuOpen ? <NavClose /> : <NavMenu />}
				</div>
			</nav>
		</div>
	)
}
