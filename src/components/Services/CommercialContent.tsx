import styles from "./CommercialContent.module.css"
import office from "../../assets/services/office.jpg"
import warehouse from "../../assets/services/warehouse.jpg"
import transportation from "../../assets/services/transport.jpg"

const commercialAreas = [
	{
		name: "Corporate Offices & Retail",
		description: "Discreet, non-disruptive pest management tailored to safeguard your brand reputation, protect employees and shoppers, and maintain a pristine commercial environment.",
		image: office,
	},
	{
		name: "Warehousing & Logistics",
		description: "Comprehensive perimeter security and inventory protection designed to prevent rodent intrusion and safeguard stored goods across large-scale facilities.",
		image: warehouse,
	},
	{
		name: "Transportations & Shipping",
		description: "Specialized transit pest control and cargo container treatments engineered to stop cross-contamination, meet transport regulations, and keep your fleet pest-free.",
		image: transportation,
	},
]

export default function CommercialContent() {
	return (
		<div className={styles.container}>
			<div className={styles.heading}>
				<div className={styles.left}>
					<h1>Protecting Your Operations, Brand Equity, and Regulatory Compliance</h1>

					<p>
						From creepy crawlies, stored product and flying insects to rodents and bed bugs, we analyse each site, the environment and risks before developing a tailored pest control plan. Our
						services ensure a pest-free environment for your business and maintain a healthy and hygienic workplace for your staff. We've been protecting local workplaces for over 14 years.
					</p>
				</div>

				<div className={styles.right}>
					<p>
						At Exa Pest Control, we understand that effective commercial pest control is not a one-size-fits-all solution. Every industry faces unique pest challenges and compliance requirements. From
						the strict hygiene standards of restaurants and food processing facilities to the discreet needs of retail outlets and the critical environments of healthcare providers, our business pest
						management strategies are meticulously tailored. We develop bespoke programs that protect your specific operations, customers, and staff from disruptive pests while adhering to all
						relevant industry regulations and audits.
					</p>

					<p>
						A pest infestation can severely impact a business's reputation, lead to costly disruptions, and even result in regulatory fines. Our comprehensive commercial pest control services go
						beyond simple eradication; they focus on prevention and ongoing monitoring to ensure your operations remain uninterrupted.
					</p>
				</div>
			</div>

			<div className={styles.places}>
				{commercialAreas.map((item) => (
					<div className={styles.place} key={item.name}>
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
