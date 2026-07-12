import styles from "./Values.module.css"
import { useRef, useState } from "react"

const values = [
	{
		title: "Safety",
		description: "We prioritize the health and well-being of your family, your pets, and your employees by using safe, highly regulated treatments and eco-friendly options whenever possible.",
	},
	{
		title: "Expertise",
		description: "Our team is comprised of extensively trained professionals who stay up-to-date with the latest entomological research and extermination techniques.",
	},
	{
		title: "Transparency",
		description: "We believe in clear communication. From our initial inspection to our final treatment, we keep you informed about what we are doing, and what it will cost.",
	},
	{
		title: "Integrity",
		description: "We stand by our work. If pests return between scheduled visits, so do we, at no extra cost to you.",
	},
]

export default function Values() {
	const containerRef = useRef<HTMLDivElement>(null)
	const [overlay, setOverlay] = useState({
		top: 0,
		left: 0,
		width: 0,
		height: 0,
		opacity: 0,
	})

	function handleCardEnter(e: React.MouseEvent<HTMLDivElement>) {
		const containerRect = containerRef.current!.getBoundingClientRect()
		const cardRect = e.currentTarget.getBoundingClientRect()

		setOverlay({
			top: cardRect.top - containerRect.top, // -container top otherwise it'll scroll too far down
			left: cardRect.left - containerRect.left,
			width: cardRect.width,
			height: cardRect.height,
			opacity: 1,
		})
	}

	function handleContainerLeave() {
		setOverlay((prev) => ({ ...prev, opacity: 0 }))
	}

	return (
		<div className={styles.container}>
			<div className={styles.title}>
				<p>Our values</p>
			</div>

			<div className={styles.main} ref={containerRef} onMouseLeave={handleContainerLeave}>
				<div
					className={styles.overlay}
					style={{
						transform: `translate(${overlay.left}px, ${overlay.top}px)`,
						width: overlay.width,
						height: overlay.height,
						opacity: overlay.opacity,
					}}
				/>

				{values.map((item) => (
					<div key={item.title} className={styles.value} onMouseEnter={handleCardEnter}>
						<p className={styles.valueName}>{item.title}</p>
						<p className={styles.valueDescription}>{item.description}</p>
					</div>
				))}
			</div>
		</div>
	)
}
