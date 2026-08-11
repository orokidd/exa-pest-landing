export default function Hero({ title, date }: { title: string; date: string }) {
	return (
		<div>
			<div>divider</div>

			<div>
				<h1>{title}</h1>
				<p>{date}</p>
			</div>
		</div>
	)
}
