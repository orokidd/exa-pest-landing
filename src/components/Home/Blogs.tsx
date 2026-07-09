import styles from "./Blogs.module.css"

import img1 from "../../assets/blogs/img1.jpg"
import img2 from "../../assets/blogs/img2.jpg"
import img3 from "../../assets/blogs/img3.png"
import img4 from "../../assets/blogs/img4.jpg"

const blogs = [
	{
		title: "5 Signs You Have a Hidden Termite Infestation",
		thumbnail: img1,
		date: "2026-06-12",
		minRead: "5 min read",
		content:
			"Termites can cause thousands of dollars in structural damage before homeowners notice their presence. Learn the early warning signs, including hollow-sounding wood, discarded wings, mud tubes, and more.",
	},
	{
		title: "Why Mosquitoes Multiply During the Rainy Season",
		thumbnail: img2,
		date: "2026-05-28",
		minRead: "4 min read",
		content: "Standing water and increased humidity create the perfect breeding environment for mosquitoes. Discover practical steps you can take to reduce mosquito populations around your home.",
	},
	{
		title: "How to Keep Cockroaches Out of Your Kitchen",
		thumbnail: img3,
		date: "2026-05-14",
		minRead: "6 min read",
		content: "Roaches are attracted to food, moisture, and clutter. Find out the best cleaning habits, storage practices, and professional treatments to prevent infestations.",
	},
	{
		title: "The Difference Between Ant Control and Ant Prevention",
		thumbnail: img4,
		date: "2026-04-30",
		minRead: "4 min read",
		content: "Getting rid of visible ants is only half the battle. Learn why targeting the colony and sealing entry points are essential for long-term ant prevention.",
	},
	{
		title: "How Often Should You Schedule Pest Control?",
		thumbnail: "/images/blogs/service.jpg",
		date: "2026-04-16",
		minRead: "7 min read",
		content: "Routine pest inspections can save you money by preventing infestations before they become serious. We explain recommended treatment schedules for homes and businesses.",
	},
	{
		title: "Rodent Warning Signs You Should Never Ignore",
		thumbnail: "/images/blogs/rodents.jpg",
		date: "2026-03-22",
		minRead: "5 min read",
		content: "Scratching sounds in the walls, droppings, and gnaw marks are just a few indicators of rodent activity. Here's what to look for and when to call a professional.",
	},
]

function BlogCard({ title, thumbnail, date, minRead, index }: { title: string; thumbnail: string; date: string; minRead: string; index: number }) {
	return (
		<div key={index} className={styles.card}>
			<div className={styles.thumbnail}>
				<img src={thumbnail} alt="" />
			</div>

			<div className={styles.details}>
				<div className={styles.detailsHeading}>
					<p>{title}</p>
				</div>

				<div className={styles.detailsFooter}>
					<p>{date}</p>
					<p>{minRead}</p>
				</div>
			</div>
		</div>
	)
}

export default function Blogs() {
	return (
		<div className={styles.blogsContainer}>
			<div className={styles.blogsHeading}>
				<div className={styles.headingLeft}>
					<p className={styles.text1}>Explore our blogs</p>
				</div>

				<div className={styles.headingRight}>
					<p className={styles.text2}>Explore stories, insights, and news from the team at Exa Pest Control— industry trends, and the thinking that drives our work.</p>
					<p className={styles.text3}>View all blogs</p>
				</div>
			</div>

			<div className={styles.cardsContainer}>
				{blogs.slice(0, 4).map((item, index) => (
					<BlogCard title={item.title} thumbnail={item.thumbnail} date={item.date} minRead={item.minRead} index={index} />
				))}
			</div>
		</div>
	)
}
