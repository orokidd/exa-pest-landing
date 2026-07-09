import styles from "./Services.module.css"
import img1 from "../../assets/kecoa.jpg"
import img2 from "../../assets/tikus.png"
import img3 from "../../assets/semut.jpg"
import img4 from "../../assets/nyamuk.webp"
import img5 from "../../assets/rayap.jpeg"

import gsap from "gsap"
import { Draggable } from "gsap/Draggable"
import { useRef } from "react"
import { useGSAP } from "@gsap/react"

// @ts-expect-error - helper is a plain JS module without types
import horizontalLoop from "../../helper/horizontalLoop"

gsap.registerPlugin(Draggable)

const services = [
	{
		image: img4,
		title: "Mosquito",
		description: "Residual spraying and larval source reduction to protect your outdoor spaces throughout the season.",
	},
	{
		image: img5,
		title: "Termite",
		description: "Liquid barrier and baiting systems protecting your structure from costly termite damage — with a warranty.",
	},
	{
		image: img1,
		title: "Cockroach",
		description: "Complete elimination using gel baits, sprays, and dust treatments targeting nests to prevent re-infestation.",
	},
	{
		image: img2,
		title: "Rodent",
		description: "Humane trapping and exclusion methods to remove rats and mice while permanently sealing entry points.",
	},
	{
		image: img3,
		title: "Ant",
		description: "Colony-targeted treatments that eliminate the queen and entire nest, not just the surface ants you can see.",
	},
]

function ServiceCard({ title, description, image }: { title: string; description: string; image: string }) {
	const card = useRef<HTMLDivElement | null>(null)

	const mouseMove = (e: React.MouseEvent) => {
		if (!card.current) return

		const rect = e.currentTarget.getBoundingClientRect()

		// Find the exact center coordinates of the box
		const centerX = rect.left + rect.width / 2
		const centerY = rect.top + rect.height / 2

		// Calculate how far the mouse is from the center in pixels
		const offsetX = e.clientX - centerX
		const offsetY = e.clientY - centerY

		// Normalize the offset into a percentage (from -1 to 1)
		const percentX = offsetX / (rect.width / 2)
		const percentY = offsetY / (rect.height / 2)

		// Define the maximum angle the box can skew
		const maxSkew = 4 // 15 degrees max

		// Calculate the final angles based on mouse position
		const skewX = percentX * maxSkew
		const skewY = percentY * maxSkew

		// Apply the transformation with GSAP
		gsap.to(card.current, {
			rotateY: skewX,
			rotateX: -skewY,
			duration: 0.2,
			ease: "power2.out",
			overwrite: true,
		})
	}

	const mouseLeave = () => {
		if (!card.current) return

		gsap.to(card.current, {
			rotateX: 0,
			rotateY: 0,
			duration: 0.6,
			ease: "power3.out",
		})
	}

	return (
		<div className={styles.card}>
			<div className={styles.innerCard} ref={card} onMouseMove={mouseMove} onMouseLeave={mouseLeave}>
				<div className={styles.cardTexts}>
					<div className={styles.textGrid}>
						<p className={styles.title}>{title}</p>
						<p className={styles.description}>{description}</p>
					</div>
				</div>

				<div className={styles.imageContainer}>
					<img src={image} className={styles.img} alt="" />
				</div>
			</div>
		</div>
	)
}

export default function Services() {
	const cardsContainer = useRef<HTMLDivElement | null>(null)
	const dragLabel = useRef<HTMLDivElement | null>(null)

	const dragLabelMove = (e: React.MouseEvent) => {
		const dragLabelElement = dragLabel.current

		gsap.to(dragLabelElement, {
            opacity: 1,
			x: e.clientX,
			y: e.clientY,
            duration: 0.5,
            ease: "power3.out",
		})
	}

	const dragLabelLeave = () => {
		const dragLabelElement = dragLabel.current

		gsap.to(dragLabelElement, {
			opacity: 0,
            duration: 0.4,
            overwrite: true,
		})
	}

	useGSAP(() => {
		if (cardsContainer.current) {
			horizontalLoop(cardsContainer.current.children, {
				paused: true,
				draggable: true,
				snap: false,
			})
		}
	})

	return (
		<div className="service">
			<div className={styles.serviceHeading}>
				<p className={styles.text1}>We create strategies and solutions to help teams tackle real-world challenges</p>
				<p className={styles.text2}>An award-winning full-service digital agency powered by the future itself. We create today for a better tomorrow.</p>
				<p className={styles.text3}>Explore our services</p>
			</div>

			<div className={styles.dragLabel} ref={dragLabel}>
				<p>Drag</p>
			</div>

			<div className={styles.cardsContainer} ref={cardsContainer} onMouseMove={dragLabelMove} onMouseLeave={dragLabelLeave}>
				{services.map((service, index) => (
					<ServiceCard key={index} title={service.title} description={service.description} image={service.image} />
				))}
			</div>
		</div>
	)
}
