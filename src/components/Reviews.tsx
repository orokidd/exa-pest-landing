import styles from "./Reviews.module.css"

import client1 from "../assets/clients-logo/logoipsum-381.png"
import client2 from "../assets/clients-logo/logoipsum-248.png"
import client3 from "../assets/clients-logo/logoipsum-363.png"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

const reviews = [
	{
		company: "Tribun Kaltim",
		review: "As expected from the team, the project was completed on time and we launched the website earlier than expected",
		logo: client3,
	},
	{
		company: "Ramayana",
		review: "As expected from the team, the project was completed on time and we launched the website earlier than expected",
		logo: client2,
	},
	{
		company: "Plaza Balikpapan",
		review: "As expected from the team, the project was completed on time and we launched the website earlier than expected",
		logo: client1,
	},
]

function ReviewCard({ review, logo, company, index }: { review: string; logo: string; company: string; index: number }) {
	return (
		<div className={`${styles.card} ${styles.numberIndex}`} key={index}>
			<div className={styles.cardHeading}>
				<p>{review}</p>
			</div>

			<div className={styles.cardFooter}>
				<div className={styles.logoWrapper}>
					<img src={logo} alt="" />
				</div>
				<p className={styles.companyName}>{company}</p>
			</div>
		</div>
	)
}

export default function Reviews() {
	const main = useRef<HTMLDivElement | null>(null)

	useGSAP(() => {
		// This works too
		// const cards = gsap.utils.toArray<HTMLDivElement>(`.${styles.card}`, main.current)

		const cards = main.current?.children

		if (!cards) return
		gsap.set(cards[0], { rotation: 0 })
		gsap.set(cards[1], { rotation: 4 })
		gsap.set(cards[2], { rotation: 8 })
	})

	return (
		<div className={styles.reviews}>
			<div className={styles.aside}>
				<p className={styles.sideHeading}>What our clients say about our work</p>
				<p className={styles.sideDescription}>Discover firsthand experiences from our clients about their journey with Exa Pest Control into our collaboration, expertise, and results delivered.</p>
			</div>

			<div className={styles.main} ref={main}>
				{reviews.map((item, index) => (
					<ReviewCard review={item.review} logo={item.logo} company={item.company} index={index} />
				))}
			</div>
		</div>
	)
}
