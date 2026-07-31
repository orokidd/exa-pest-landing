import styles from "./ResidentialContent.module.css"

import house from "../../assets/services/house.jpg"
import hotel from "../../assets/services/hotel.jpg"
import apartment from "../../assets/services/apart.jpg"

const residentialAreas = [
    {
        name: "Residences & Houses",
        description: "Tailored home protection plans using family- and pet-safe treatments to safeguard your living spaces, foundation, and yard from common household pests.",
        image: house,
    },
    {
        name: "Hotels & Resort",
        description: "Discreet, high-priority extermination and prevention services designed to protect guest experiences, eliminate bed bug risks, and maintain flawless hygiene standards.",
        image: hotel,
    },
    {
        name: "Apartments & Studio",
        description: "Comprehensive multi-unit pest management engineered to stop pests from traveling through shared walls, utility pipes, and tenant common areas.",
        image: apartment,
    },
]

export default function ResidentialContent() {
	return (
		<div className={styles.container}>
			<div className={styles.heading}>
				<div className={styles.left}>
					<h1>Year Round Pest Protection for Your Home</h1>

					<p>
						Our residential pest control services are designed for homes of all types, from standalone houses to townhouses, and apartments. With technicians who understand the pest risks unique to
						each region, we provide safe and effective treatments that protect your family from cockroaches, ants, spiders, rodents, termites and more.
					</p>
				</div>

				<div className={styles.right}>
					<p>
						Every visit includes a thorough inspection of internal and external areas, including kitchens, bathrooms, roof voids and outdoor living spaces. By identifying moisture issues, entry
						points, harbourage zones and early signs of activity, our technicians create a tailored plan that targets pests at the source.
					</p>

					<p>
						When it comes to comprehensive and reliable pest control for houses, homeowners across Balikpapan consistently choose Exa Pest Control for our proven results and unwavering commitment to
						service excellence. We pride ourselves on delivering highly effective, safe, and reliable solutions that genuinely resolve your pest problems and provide lasting peace of mind. Our
						dedication to customer satisfaction is clearly reflected in the positive feedback and endorsements we receive from countless homeowners who have experienced our work.
					</p>
				</div>
			</div>

			<div className={styles.places}>
				{residentialAreas.map((item) => (
					<div className={styles.place}>
						<div className={styles.placeContent}>
							<h1>{item.name}</h1>
							<p>{item.description}</p>
						</div>

						<div className={styles.placeImage}>
							<img src={item.image} alt="" />
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
