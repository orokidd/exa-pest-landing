import styles from "./Transition.module.css"
import bgVid from "../../assets/video/bg2.mp4"

export default function Transition() {
	return (
		<div className={styles.container}>
			<video className={styles.backgroundVideo} autoPlay muted loop playsInline>
				<source src={bgVid} type="video/mp4" />
			</video>

            <div className={styles.overlay}></div>

			<div className={styles.content}>
				<h1 className={styles.itemHeader}>Our Commitment to You</h1>
				<p className={styles.itemDesc}>
					We take pride in delivering comprehensive pest control services, utilizing industry-leading techniques to design customized treatment plans that perfectly meet the expectations of both our
					residential and commercial clients. When you choose Exa Pest, you are choosing a partner who will treat your property with the same respect and urgency as we would our own.
				</p>
			</div>
		</div>
	)
}
