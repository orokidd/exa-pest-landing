import styles from "./Services.module.css"
import img1 from "../assets/img10.jpg"
import img2 from "../assets/img11.jpg"
import img3 from "../assets/img12.jpg"
import img4 from "../assets/img4.jpeg"
import img5 from "../assets/img5.jpeg"
import img6 from "../assets/img6.jpeg"
import gsap from "gsap"
import { Draggable } from "gsap/Draggable"
import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import horizontalLoop from "../helper/horizontalLoop"

gsap.registerPlugin(Draggable)

const services = [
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
		image: img6,
		title: "Spider",
		description: "Safe removal of venomous spiders, wasp nests, and hornets from around your home and garden.",
	},
]

function ServiceCard({ title, description, image }: { title: string; description: string; image: string }) {
	return (
		<div className={styles.card}>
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
	)
}

export default function Services() {
	const dragRef = useRef<HTMLDivElement | null>(null)

	useGSAP(() => {
		if (dragRef.current) {
			    horizontalLoop(dragRef.current.children, {
				    paused: true,
				    draggable: true,
                    snap: false,
			})
		}
	})

	return (
		<div className="service">
			<div className="service-heading">
				<p className="text-1">We create strategies and solutions to help teams tackle real-world challenges</p>
				<p className="text-2">An award-winning full-service digital agency powered by the future itself. We create today for a better tomorrow.</p>
				<p className="text-3">Explore our services</p>
			</div>

			<div className={styles.cardsContainer} ref={dragRef}>
				{services.map((service, index) => (
					<ServiceCard key={index} title={service.title} description={service.description} image={service.image} />
				))}
			</div>
		</div>
	)
}
