import styles from "./Reviews.module.css"

import client1 from "../assets/clients-logo/logoipsum-381.png"
import client2 from "../assets/clients-logo/logoipsum-248.png"
import client3 from "../assets/clients-logo/logoipsum-363.png"
import { LucideArrow } from "../assets/icons.jsx"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

// @ts-expect-error - helper is a plain JS module without types
import horizontalLoop from "../helper/horizontalLoop"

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
				<p>“{review}”</p>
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
	const cardsContainer = useRef<HTMLDivElement | null>(null)
	const reviewsContainer = useRef<HTMLDivElement | null>(null)
	const loopContainer = useRef<HTMLDivElement | null>(null)

	useGSAP(() => {
		if (!cardsContainer.current) return

		const cards = Array.from(cardsContainer.current.children)
		// const setY = [0, 40, 80]
		const rotation = [20, -40, 50]

		// cards.forEach((card, index) => {
		// 	gsap.set(card, {
		// 		y: -setY[index],
		// 	})
		// })

		const tl = gsap.timeline({
			scrollTrigger: {
				trigger: reviewsContainer.current,
				pin: true,
				start: "top top",
				end: "+=2500",
				scrub: 1,
			},
		})

		cards.reverse().forEach((card, index) => {
			tl.to(card, { y: -850, rotate: rotation[index] })
		})

		horizontalLoop(loopContainer.current?.children, {
			repeat: -1,
			speed: 0.5,
			paused: false,
		})
	})

	return (
		<div className={styles.reviews} ref={reviewsContainer}>
			<div className={styles.topSection}>
				<div className={styles.aside}>
					<p className={styles.sideHeading}>What our clients say about our work</p>
					<p className={styles.sideDescription}>Discover firsthand experiences from our clients about their journey with Exa Pest Control into our collaboration, expertise, and results delivered.</p>

					<div className={styles.outterButton}>
						<div className={styles.innerButton}>
							<p>Get in touch</p>
							<LucideArrow />
						</div>
					</div>
				</div>

				<div className={styles.main}>
					<div className={styles.slidingCards} ref={cardsContainer}>
						{reviews.map((item, index) => (
							<ReviewCard review={item.review} logo={item.logo} company={item.company} index={index} />
						))}
					</div>

					<div className={styles.staticCardContainer}>
						<div className={styles.staticCard}>
							<p className={styles.heading}>Inspired by our clients stories and ready to become the next one? Get in touch with us!</p>
							<p className={styles.contact}>(+44) 207-4823-128 sales@fourmeta.com</p>
							<p className={styles.address}>Unit 212, Second Floor, Nile Business Centre, 56-60 Nelson St, London E1 2DE</p>
						</div>
					</div>
				</div>
			</div>

			<div className={styles.bottomSection}>
				<div className={styles.dataNumbers} ref={loopContainer}>
					<div className={styles.dataItem}>
						<p className={styles.itemHeading}>100+</p>
						<p className={styles.itemDetails}>Properties Protected</p>
					</div>

					<div className={styles.dataItem}>
						<p className={styles.itemHeading}>15+</p>
						<p className={styles.itemDetails}>Years of Experience</p>
					</div>

					<div className={styles.dataItem}>
						<p className={styles.itemHeading}>1M+</p>
						<p className={styles.itemDetails}>Pests Eradicated</p>
					</div>

					<div className={styles.dataItem}>
						<p className={styles.itemHeading}>100%</p>
						<p className={styles.itemDetails}>Eco Friendly</p>
					</div>

					<div className={styles.dataItem}>
						<p className={styles.itemHeading}>24H</p>
						<p className={styles.itemDetails}>Response</p>
					</div>

					<div className={styles.dataItem}>
						<p className={styles.itemHeading}>100+</p>
						<p className={styles.itemDetails}>Properties Protected</p>
					</div>

					<div className={styles.dataItem}>
						<p className={styles.itemHeading}>15+</p>
						<p className={styles.itemDetails}>Years of Experience</p>
					</div>

					<div className={styles.dataItem}>
						<p className={styles.itemHeading}>1M+</p>
						<p className={styles.itemDetails}>Pests Eradicated</p>
					</div>

					<div className={styles.dataItem}>
						<p className={styles.itemHeading}>100%</p>
						<p className={styles.itemDetails}>Eco Friendly</p>
					</div>

					<div className={styles.dataItem}>
						<p className={styles.itemHeading}>24H</p>
						<p className={styles.itemDetails}>Response</p>
					</div>
				</div>
			</div>
		</div>
	)
}
