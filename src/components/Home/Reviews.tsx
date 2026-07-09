import styles from "./Reviews.module.css"

import client1 from "../../assets/clients-logo/logoipsum-381.png"
import client2 from "../../assets/clients-logo/logoipsum-248.png"
import client3 from "../../assets/clients-logo/logoipsum-363.png"
import { LucideArrow } from "../../assets/icons.tsx"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useDevice } from "../../helper/useDevice.ts"

// @ts-expect-error - helper is a plain JS module without types
import horizontalLoop from "../../helper/horizontalLoop.js"

const reviews = [
	{
		company: "Tribun Kaltim",
		review: "As expected from the team, the project was completed on time and we launched the website earlier than expected.",
		logo: client3,
	},
	{
		company: "Ramayana",
		review: "As expected from the team, the project was completed on time and we launched the website earlier than expected.",
		logo: client2,
	},
	{
		company: "Plaza Balikpapan",
		review: "As expected from the team, the project was completed on time and we launched the website earlier than expected.",
		logo: client1,
	},
]

const stats = [
	{ value: "100+", label: "Properties Protected" },
	{ value: "15+", label: "Years of Experience" },
	{ value: "1M+", label: "Pests Eradicated" },
	{ value: "100%", label: "Eco Friendly" },
	{ value: "24H", label: "Response Time" },
]

const contactInfo = {
	heading: "Inspired by our clients' stories and ready to become the next one? Get in touch with us!",
	contact: "(+62) 853 8771 1288 exapest@gmail.com",
	address: "Jl. Padat Karya Rt. 20 No. 07 Kel. Batu Ampar Kec. Balikpapan Utara",
}

const CARD_ROTATIONS = [20, -40, 50]
const SCROLL_DISTANCE = 850
const LOOP_SPEED = 0.5

function ReviewCard({ review, logo, company }: { review: string; logo: string; company: string }) {
	return (
		<div className={styles.card}>
			<div className={styles.cardHeading}>
				<p>“{review}”</p>
			</div>

			<div className={styles.cardFooter}>
				<div className={styles.logoWrapper}>
					<img src={logo} alt={company} />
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

	const { isMobile, isTablet, isDesktop } = useDevice();

	const getScrollDistance = () => {
		if (isMobile) return 1200;
		if (isTablet) return 1000;
		if (isDesktop) return 850;
		return 850; // Default value if none of the conditions match
	}

	useGSAP(() => {
		if (!cardsContainer.current) return

		const cards = Array.from(cardsContainer.current.children)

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
			tl.to(card, {
				y: -getScrollDistance(),
				rotate: CARD_ROTATIONS[index],
			})
		})

		horizontalLoop(loopContainer.current?.children, {
			repeat: -1,
			speed: LOOP_SPEED,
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
						{reviews.map(({ company, review, logo }) => (
							<ReviewCard key={company} company={company} review={review} logo={logo} />
						))}
					</div>

					<div className={styles.staticCardContainer}>
						<div className={styles.staticCard}>
							<p className={styles.heading}>{contactInfo.heading}</p>
							<p className={styles.contact}>{contactInfo.contact}</p>
							<p className={styles.address}>{contactInfo.address}</p>
						</div>
					</div>
				</div>
			</div>

			<div className={styles.bottomSection}>
				<div className={styles.dataNumbers} ref={loopContainer}>
					{/* Data into array twice */}
					{[...stats, ...stats].map((item, index) => (
						<div className={styles.dataItem} key={`${item.label}-${index}`}>
							<p className={styles.itemHeading}>{item.value}</p>
							<p className={styles.itemDetails}>{item.label}</p>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
