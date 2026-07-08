import { createContext, useContext, useState } from "react"
import type { ReactNode } from "react"

type NavbarContextType = {
	isMenuOpen: boolean
	openMenu: () => void
	closeMenu: () => void
	toggleMenu: () => void
}

const NavbarContext = createContext<NavbarContextType | null>(null)

export function NavbarProvider({ children }: { children: ReactNode }) {
	const [isMenuOpen, setIsMenuOpen] = useState(false)

	const openMenu = () => setIsMenuOpen(true)
	const closeMenu = () => setIsMenuOpen(false)
	const toggleMenu = () => setIsMenuOpen((prev) => !prev)

	return (
		<NavbarContext
			value={{
				isMenuOpen,
				openMenu,
				closeMenu,
				toggleMenu,
			}}>
			{children}
		</NavbarContext>
	)
}

export function useNavbar() {
	const context = useContext(NavbarContext)

	if (!context) {
		throw new Error("useNavbar must be used inside NavbarProvider")
	}

	return context
}
