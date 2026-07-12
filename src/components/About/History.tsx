import styles from "./History.module.css"
import image from '../../assets/img20.jpeg'

export default function History() {
	return (
		<div className={styles.container}>
			<div className={styles.image}>
                <img src={image} alt="" />
            </div>

			<div className={styles.description}>
				<p>
					We are building a pipeline of innovative small molecule therapies by decoding complex biology. Inspired by the groundbreaking work of our co-founder, Prof. Jim Collins at MIT, our team’s
					research has been repeatedly highlighted in Nature, Nature Aging, Nature Protocols, and Cell.
				</p>
				<p>Today, we focus on combating age-related diseases, with the long-term goal of transforming the fundamental biology of aging.</p>
			</div>
		</div>
	)
}
