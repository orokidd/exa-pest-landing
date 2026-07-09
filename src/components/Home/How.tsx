import styles from "./How.module.css"
import inspect from "../../assets/json/search.json"
import plan from "../../assets/json/note.json"
import bug from "../../assets/json/bug.json"
import message from "../../assets/json/chat.json"

import { useRef } from "react"
import { Player } from "@lordicon/react"

const how = [
	{
		icon: inspect,
		title: "Free Inspection",
		description: "Our expert visits your property, identifying all pest threats and entry points.",
	},
	{
		icon: plan,
		title: "Custom Plan",
		description: "We design a targeted treatment plan specific to your problem and property.",
	},
	{
		icon: bug,
		title: "Treatment",
		description: "Safe, professional treatment using proven methods with minimal disruption.",
	},
	{
		icon: message,
		title: "Follow-Up",
		description: "We monitor and follow up to ensure pests are completely gone — and stay gone.",
	},
]

function Card({ title, description, icon }: { title: string; description: string; icon: object }) {
	const playerRef = useRef<Player | null>(null)

    const mouseEnter = () => {
        playerRef.current?.playFromBeginning()
    }

	return (
		<div className={styles.card} onMouseEnter={mouseEnter}>
			<div className={styles.outerBorder}></div>

			<div className={styles.cardHeading}>
				{/* <img src={image} alt="" /> */}
				<Player ref={playerRef} icon={icon} size={120} />
				<div className={styles.cardTitle}>{title}</div>
			</div>

			<div className={styles.cardDetails}>
				<div className={styles.description}>{description}</div>
			</div>
		</div>
	)
}

export default function How() {
	return (
		<div className="how-container">
			<div className={styles.heading}>
				<p className={styles.smallText}>Our Approach</p>
				<p className={styles.bigText}>
					By utilizing eco-friendly methods, years of experience, and trained expertise, we are able to create a pest-free, healthy environments for your home and business.
				</p>
			</div>

			<div className={styles.cardsContainer}>
				{how.map((item) => (
					<Card title={item.title} description={item.description} icon={item.icon} />
				))}
			</div>
		</div>
	)
}
