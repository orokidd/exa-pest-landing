import companyLogo from "../assets/exa-logo.png"
import styles from "./Navbar.module.css"
import { NavMenu, NavClose } from "../assets/icons.tsx"
import { useEffect, useRef, useState } from "react"

type NavbarProps = {
	openMenu: () => void
	closeMenu: () => void
	isOpen: boolean
}

export default function Navbar({ openMenu, closeMenu, isOpen }: NavbarProps) {
	const [hidden, setHidden] = useState(false)
	const lastScrollY = useRef(0)

	const handleMenuClick = () => {
		if (isOpen) {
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

				<div className={styles.menuIcon} onClick={handleMenuClick}>
					{isOpen ? <NavClose /> : <NavMenu />}
				</div>
			</nav>
		</div>
	)
}
