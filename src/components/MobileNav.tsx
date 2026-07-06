import styles from "./MobileNav.module.css"

type MobileMenuProps = {
	isOpen: boolean
	closeMenu: () => void
}

export default function MobileNav({ isOpen, closeMenu }: MobileMenuProps) {
	return (
		<div className={`${styles.mobileNav} ${isOpen ? styles.open : ""}`} onClick={closeMenu}>
			<div className={styles.mobileNavLinks} onClick={(e) => e.stopPropagation()}>
				<a href="#services">Services</a>
				<a href="#about">About</a>
				<a href="#contact">News</a>
                <a href="#contact">Contact</a>
			</div>
		</div>
	)
}
