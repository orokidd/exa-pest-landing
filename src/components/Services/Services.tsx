import { useState } from "react"
import styles from "./Services.module.css"
import CommercialContent from "./CommercialContent"
import ResidentialContent from "./ResidentialContent"

const services = [
	{
		title: "Commercial Services",
		content: <CommercialContent />,
	},
	{
		title: "Residential Services",
		content: <ResidentialContent />,
	},
]

function Service({ title, content, index, isOpen, onToggle }: { title: string; content: React.ReactNode; index: number; isOpen: boolean; onToggle: () => void }) {
	return (
		<div className={styles.service}>
			<button className={styles.heading} onClick={onToggle} aria-expanded={isOpen}>
				<span className={styles.headingNumber}>0{index + 1}.</span>
				<p>{title}</p>
				<span className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}>+</span>
			</button>

			<div className={`${styles.contentWrapper} ${isOpen ? styles.contentOpen : ""}`}>
				<div className={styles.content}>{content}</div>
			</div>
		</div>
	)
}

export default function Services() {
	const [openIndex, setOpenIndex] = useState<number | null>(null)

	const handleToggle = (index: number) => {
		setOpenIndex((prev) => (prev === index ? null : index))
	}

	return (
		<div className={styles.container}>
			<div className={styles.services}>
				{services.map((service, index) => (
					<Service key={service.title} title={service.title} content={service.content} index={index} isOpen={openIndex === index} onToggle={() => handleToggle(index)} />
				))}
			</div>
		</div>
	)
}
