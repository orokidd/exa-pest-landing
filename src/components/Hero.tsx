import heroImg from "../assets/hero-img4.jpeg"

export default function Hero() {
	return (
		<div className="hero">
			<div>
				<img src={heroImg} className="hero-img" alt="Man Fogging Houses" />
			</div>

			<div className="hero-text">
				<p className="big-text">We Eliminate Every Pest, Guaranteed</p>
				<p className="small-text">Professional pest control for homes and businesses. Fast, safe, and guaranteed results — or we come back for free.</p>
			</div>
		</div>
	)
}
