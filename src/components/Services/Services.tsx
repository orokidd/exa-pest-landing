import { useState } from "react"
import styles from "./Services.module.css"

const services = [
	{
		title: "Commercial Services",
		content: `By integrating programmable, light-responsive domains with automated high-throughput screens, our optogenetics platform interrogates biological systems with millisecond temporal precision
                        and micron-scale spatial resolution. This uniquely modular system allows researchers to resolve compound effects in real time, across diverse targets, cell types, and disease-relevant
                        contexts, providing a level of precision and control not achievable with conventional screening technologies. Unlike traditional perturbation agents and pharmacological tools, our
                        synthetic biology approaches enable selective, pathway-specific activation without off-target or systemic confounding effects, generating clean, high-fidelity, on-pathway datasets. This is
                        especially critical in phenotypic screening and AI-driven discovery, where data quality remains a major bottleneck to extracting meaningful insights.`,
	},
	{
		title: "Residential Services",
		content: `Our synthetic biology tools are seamlessly integrated with both the latest and classical chemistry approaches to drive drug discovery. We apply these methods for target deconvolution and
                        validation in phenotypic screens, as well as for small molecule optimization across both phenotypic and target-based campaigns. Designed for the AI era, our continuously expanding in-house
                        compound libraries are built for maximum chemical diversity, fueling novel discoveries and enabling deeper exploration of chemical space. An advanced AI-driven engine supports every step
                        from compound design to optimization.`,
	},
]

function Service({ title, content, isOpen, onToggle }: { title: string; content: string; isOpen: boolean; onToggle: () => void }) {
	return (
		<div className={styles.service}>
			<button className={styles.heading} onClick={onToggle} aria-expanded={isOpen}>
				<p>{title}</p>
				<span className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}>+</span>
			</button>

			<div className={`${styles.contentWrapper} ${isOpen ? styles.contentOpen : ""}`}>
				<div className={styles.content}>
					<p>{content}</p>
				</div>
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
					<Service key={service.title} title={service.title} content={service.content} isOpen={openIndex === index} onToggle={() => handleToggle(index)} />
				))}
			</div>
		</div>
	)
}
