import { useState } from "react"
import styles from "./Faq.module.css"
import { LucideArrow } from "../../assets/icons.tsx"

const faqs = [
	{
		question: "How long does a pest treatment take?",
		answer: "Most treatments take between 30 minutes and 2 hours depending on the size of the property and the severity of the infestation.",
	},
	{
		question: "Are your treatments safe for children and pets?",
		answer: "Yes. We use professional-grade products and apply them according to safety guidelines. We will also provide any necessary precautions before treatment.",
	},
	{
		question: "How often should I schedule pest control?",
		answer: "For most homes, quarterly treatments are recommended. Businesses and high-risk properties may require more frequent visits.",
	},
	{
		question: "Do you provide a warranty?",
		answer: "Yes. Many of our services include a warranty period. If pests return during that period, we'll come back and retreat the area.",
	},
    {
		question: "How quickly will I see results after a treatment?",
		answer: "You will typically see a significant reduction in pest activity within 24 to 48 hours. However, it’s completely normal to see a temporary spike in pest sightings right after we leave. This happens because our products disrupt their nesting areas and force them out into the open before eliminating them.",
	},
    {
		question: "Do I need to leave my home during the service?",
		answer: "For the vast majority of our standard treatments (like ants, spiders, or routine maintenance), you do not need to leave. If a specialized treatment requires you to step away for a few hours—such as certain indoor flea or bed bug treatments—we will let you know well in advance so you can plan ahead.",
	},
]

function FAQItem({ question, answer, active, onClick }: { question: string; answer: string; active: boolean; onClick: () => void }) {
	return (
		<div className={styles.item}>
			<button className={`${styles.question} ${active ? styles.active : ""}`} onClick={onClick}>
				<span>{question}</span>
				<span>{active ? "−" : "+"}</span>
			</button>

			<div className={`${styles.answerWrapper} ${active ? styles.open : ""}`}>
				<p className={styles.answer}>{answer}</p>
			</div>
		</div>
	)
}

export default function FAQ() {
	const [activeIndex, setActiveIndex] = useState<number | null>(null)

	return (
		<section className={styles.faq}>
			<div className={styles.aside}>
                <div className={styles.faqText}>
                    <div className={styles.smallDot}></div>
                    <p>FAQs</p>
                </div>

                <div className={styles.contactContainer}>
                    <p>Got more questions?</p>
					<p>Chat with us.</p>

                    <div className={styles.outterButton}>
						<div className={styles.innerButton}>
							<p>Book a call now</p>
							<LucideArrow />
						</div>
					</div>
                </div>
            </div>

			<div className={styles.main}>
				<h2 className={styles.heading}>What you need to consider before partnering with us.</h2>

				<div className={styles.list}>
					{faqs.map((faq, index) => (
						<FAQItem key={faq.question} question={faq.question} answer={faq.answer} active={activeIndex === index} onClick={() => setActiveIndex(activeIndex === index ? null : index)} />
					))}
				</div>
			</div>
		</section>
	)
}
