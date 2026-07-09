import styles from "./WhyUs.module.css"
import img1 from "../../assets/img1.jpeg"
import img2 from "../../assets/img2.jpeg"
import img3 from "../../assets/img3.jpeg"
import img4 from "../../assets/img4.jpeg"
import img5 from "../../assets/img5.jpeg"
import img6 from "../../assets/img6.jpeg"

import { ArrowRight, ArrowLeft } from "../../assets/icons.tsx"

import { useRef, useState } from "react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"

const whyUs = [
	{
		image: img1,
		title: "Experience",
		description:
			"Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
	},
	{
		image: img2,
		title: "Fully Licensed",
		description:
			"Sollicitudin sagittis tristique molestie integer pretium varius conubia vel. Orci vulputate tempor hac senectus sem donec nunc purus ad metus quam platea praesent nec nibh. Hendrerit porttitor interdum imperdiet tristique viverra metus tempus tristique pulvinar dui tempus.",
	},
	{
		image: img3,
		title: "Rapid Response",
		description:
			"Nisl posuere mollis et integer auctor faucibus etiam lobortis. Convallis taciti aptent odio feugiat dictum ipsum felis urna mi pulvinar. Euismod vestibulum iaculis platea tempus cras eros mi ante consequat nibh litora tristique rutrum. Lorem per enim quam nam placerat vel.",
	},
	{
		image: img4,
		title: "Safety Certificate",
		description:
			"Blandit faucibus finibus duis accumsan etiam blandit pellentesque et ultricies viverra risus venenatis praesent. Venenatis habitasse praesent erat blandit sapien maecenas lobortis molestie bibendum. Sem potenti vel interdum hendrerit cras blandit ac pulvinar.",
	},
	{
		image: img5,
		title: "Industry Standard",
		description:
			"Lacus curae adipiscing aenean ac consectetur volutpat purus ultrices nunc risus non dui placerat lorem. Vehicula vivamus vehicula dignissim dapibus aliquam massa eu id facilisis enim consectetur arcu senectus auctor adipiscing. Quisque fusce arcu adipiscing porttitor tellus eu nibh aenean donec felis.",
	},
	{
		image: img6,
		title: "Proven Method",
		description:
			"Mattis nulla dolor dolor pretium orci turpis posuere libero. Semper facilisis nullam eleifend vitae aenean nisi. Praesent maecenas curabitur eros lectus metus proin phasellus malesuada feugiat cras habitasse netus arcu sem per. Volutpat consequat senectus morbi et integer habitant a porttitor pharetra augue sit condimentum.",
	},
]

function Title({ text, active, mouseEnter }: { text: string; active: boolean; mouseEnter: (e: React.MouseEvent) => void }) {
	return (
		<p onMouseEnter={mouseEnter} className={`${styles.title} ${active ? styles.active : ""}`}>
			{text}
		</p>
	)
}

function SelectionBar({ active }: { active: boolean }) {
	return <div className={`${styles.bar} ${active ? styles.activeBar : ""}`}></div>
}

export default function WhyUs() {
	const [active, setActive] = useState<string>("Experience")
	const activeItem = whyUs.find((item) => item.title === active)
	const activeIndex = whyUs.findIndex((item) => item.title === active)

	const picture = useRef<HTMLDivElement | null>(null)
	const headers = useRef<HTMLDivElement | null>(null)
	const description = useRef<HTMLDivElement | null>(null)

	const movePicture = (e: React.MouseEvent) => {
		const titleRect = e.currentTarget.getBoundingClientRect()
		const headersRect = headers.current!.getBoundingClientRect()
		const imageHeight = picture.current?.offsetHeight ?? 0

		gsap.to(picture.current, {
			y: titleRect.top - headersRect.top + titleRect.height / 2 - imageHeight / 2, // To make the picture vertically center with the p tag
			duration: 0.6,
		})
	}

	const changeActive = (title: string) => {
		setActive(title)
	}

	const nextButton = () => {
		const nextIndex = (activeIndex + 1) % whyUs.length
		setActive(whyUs[nextIndex].title)
	}

	const prevButton = () => {
		const prevIndex = (activeIndex - 1 + whyUs.length) % whyUs.length
		setActive(whyUs[prevIndex].title)
	}

	useGSAP(() => {
		if (!description.current) return

		const split = new SplitText(description.current, {
			type: "lines,words",
		})

		gsap.from(split.lines, {
			y: 20,
			opacity: 0,
			stagger: 0.1,
			delay: 0.2,
			ease: "power3.out",
		})

		return () => {
			split.revert()
		}
	}, [active])

	return (
		<div className={styles.container}>
			<div className={styles.side}>
				<div className={styles.selections}>
					{whyUs.map((item) => (
						<SelectionBar active={active === item.title} key={item.title} />
					))}
				</div>

				<div className={styles.buttonsContainer}>
					<div className={styles.buttons}>
						<button onClick={prevButton}>
							<ArrowLeft />
						</button>

						<button onClick={nextButton}>
							<ArrowRight />
						</button>
					</div>

					<div className={styles.indicator}>
						<p>
							0{activeIndex + 1} / 0{whyUs.length}
						</p>
					</div>
				</div>
				<p className={styles.descriptionText} ref={description}>
					{activeItem?.description}
				</p>
			</div>

			<div className={styles.headers} ref={headers}>
				<div className={styles.headerTexts}>
					<div className={styles.smallDot}></div>
					<p className={styles.whyWorkWithUs}>Why work with us</p>
				</div>

				<div className={styles.titles}>
					{whyUs.map((item) => (
						<Title
							text={item.title}
							mouseEnter={(e) => {
								movePicture(e)
								changeActive(item.title)
							}}
							active={active === item.title}
							key={item.title}
						/>
					))}
				</div>

				<div className={styles.imageContainer} ref={picture}>
					{whyUs.map((item) => (
						<img key={item.title} src={item.image} className={`${styles.img} ${active === item.title ? styles.imageActive : ""}`} alt="" />
					))}
				</div>
			</div>
		</div>
	)
}
