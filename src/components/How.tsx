import styles from "./How.module.css"
import inspect from "../assets/search.gif"
import plan from "../assets/note.gif"
import bug from "../assets/bug.gif"
import message from "../assets/msg.gif"

import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useRef } from "react"

const how = [
	{
		image: inspect,
		title: "Free Inspection",
		description: "Our expert visits your property, identifying all pest threats and entry points.",
	},
	{
		image: plan,
		title: "Custom Plan",
		description: "We design a targeted treatment plan specific to your problem and property.",
	},
	{
		image: bug,
		title: "Treatment",
		description: "Safe, professional treatment using proven methods with minimal disruption.",
	},
	{
		image: message,
		title: "Follow-Up",
		description: "We monitor and follow up to ensure pests are completely gone — and stay gone.",
	},
]

function Card({ title, description, image }: { title: string; description: string; image: string }) {
	const cardHeading = useRef<HTMLDivElement | null>(null)
	const tl = useRef<gsap.core.Timeline | null>(null)

    const cardEnter = () => {
        tl.current?.play()
    }

    const cardLeave = () => {
        tl.current?.reverse()
    }

	useGSAP(() => {
		tl.current = gsap.timeline({ paused: true })

		tl.current.to(cardHeading.current, {
			x: -200,
			opacity: 0,
			duration: 0.4,
		})
	})

	// useGSAP(() => {
	// 	gsap.set(cardDescription.current, { x: 200, opacity: 0 })
	// })

	return (
		<div className={styles.card} onMouseEnter={cardEnter} onMouseLeave={cardLeave}>
			<div className={styles.cardHeading} ref={cardHeading}>
				<img src={image} alt="" />
				<div className={styles.cardTitle}>{title}</div>
			</div>

			<div className={styles.cardDetails}>
				{/* <div className={styles.description}>
					{description}
				</div> */}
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
					<Card title={item.title} description={item.description} image={item.image} />
				))}
			</div>
		</div>
	)
}
