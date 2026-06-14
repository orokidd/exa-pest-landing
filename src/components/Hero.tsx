import heroImg from "../assets/hero-img4.jpeg"

export default function Hero() {
	return (
		<div className="hero">
			<div className="hero-image">
				<img src={heroImg} className="hero-img" alt="Man Fogging Houses" />
			</div>

			<div className="hero-text">
				<p className="big-text">We Eliminate Every Pest, Guaranteed</p>
				<p className="small-text">
					Professional pest control for homes and businesses.
					<br />
					Fast, safe, and guaranteed results.
				</p>
			</div>

			<div className="hero-button">
				<p>Get Free Inspection</p>
			</div>
		</div>
	)
}
