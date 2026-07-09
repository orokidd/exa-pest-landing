import styles from "./Transition.module.css"
import img1 from "../../assets/img13.jpeg"
import img2 from "../../assets/img8.jpeg"
import img3 from "../../assets/img9.jpeg"
import img4 from "../../assets/img15.jpeg"

import { useRef, useEffect, useState } from "react"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
gsap.registerPlugin(ScrollTrigger)

export default function Transition() {
	const [currentImage, setCurrentImage] = useState(0)
	const images = [img1, img2, img3, img4];

	const wrapper = useRef<HTMLDivElement | null>(null)
	const paragraphOne = useRef<HTMLParagraphElement | null>(null)
	const paragraphTwo = useRef<HTMLParagraphElement | null>(null)
	const image = useRef<HTMLImageElement | null>(null)

	useGSAP(() => {
		ScrollTrigger.create({
			trigger: wrapper.current,
			start: "top top",
			end: "+=1200",
			pin: true,
		})

		gsap
			.timeline({
				scrollTrigger: {
					trigger: wrapper.current,
					start: "top center",
					scrub: true,
				},
			})
			.from(
				paragraphOne.current,
				{
					x: -500,
					duration: 2,
					opacity: 0,
				},
				0,
			) //starts at 0 second
			.from(
				paragraphTwo.current,
				{
					x: 500,
					duration: 2,
					opacity: 0,
				},
				0,
			)
			.from(
				image.current,
				{
					scale: 0,
					duration: 2,
				},
				0,
			)
	})

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentImage((prev) => (prev + 1) % images.length)
		}, 1000)

		return () => clearInterval(interval)
	}, [images.length])

	return (
		<div className={styles.mainWrapper} ref={wrapper}>
			<div className={styles.stack}>
				<div className={styles.textContainer}>
					<p ref={paragraphOne}>EST</p>
					<p ref={paragraphTwo}>2014</p>
				</div>

				<div className={styles.imageContainer} ref={image}>
					<img src={images[currentImage]} alt="" />
				</div>
			</div>

			<div className={styles.paragraph}>
				Your website is where ideal customers decide if you're worth their time. We take what makes you irreplaceable, shape the entire experience around it, and make sure they feel that before they
				read another word.
			</div>
		</div>
	)
}
