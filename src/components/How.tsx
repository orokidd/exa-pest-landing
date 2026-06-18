import styles from "./How.module.css"

const how = [
	{
		title: "Free Inspection",
		description: "Our expert visits your property, identifying all pest threats and entry points.",
	},
	{
		title: "Custom Plan",
		description: "We design a targeted treatment plan specific to your problem and property.",
	},
	{
		title: "Treatment",
		description: "Safe, professional treatment using proven methods with minimal disruption.",
	},
	{
		title: "Follow-Up",
		description: "We monitor and follow up to ensure pests are completely gone — and stay gone.",
	},
]

function Card({ title, description }: { title: string; description: string }) {
	return (
		<div className={styles.card}>
			<div className="details">
				<div className="heading">{title}</div>
				<div className="description">{description}</div>
			</div>
		</div>
	)
}

export default function How() {
	return (
		<div className="how-container">
			<div className={styles.heading}>
				<p>By utilizing eco-friendly methods, years of experience, and trained expertise, we are able to create a pest-free, healthy environments for your home and business.</p>
			</div>

			<div className={styles.cardsContainer}>
				{how.map((item) => (
					<Card title={item.title} description={item.description} />
				))}
			</div>
		</div>
	)
}
