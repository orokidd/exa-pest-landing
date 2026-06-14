import companyLogo from '../assets/exa-logo.png'

export default function Navbar() {
	return (
		<nav className="navbar">
			<div className='nav-logo'>
				<img src={companyLogo} className="nav-logo-img" alt="Exa Pest Logo" />
			</div>
			<div className="nav-links">
				<p>Services</p>
				<p>About Us</p>
				<p>News</p>
			</div>
			<div>
				<button>Contact Us</button>
			</div>
		</nav>
	)
}
