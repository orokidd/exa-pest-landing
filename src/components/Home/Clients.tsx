import styles from "./Clients.module.css";

import tribunLogo from "../../assets/clients-logo/tribun.png";
import djpLogo from "../../assets/clients-logo/djp.png";
import ramayanaLogo from "../../assets/clients-logo/ramayana.png";
import plazaLogo from "../../assets/clients-logo/plazabpn.jpg";

const clients = [
	{ name: "Tribun Kaltim", logo: tribunLogo },
	{ name: "DJP", logo: djpLogo },
	{ name: "Ramayana", logo: ramayanaLogo },
	{ name: "Plaza Balikpapan", logo: plazaLogo },
	{ name: "Tribun Kaltim", logo: tribunLogo },
	{ name: "DJP", logo: djpLogo },
	{ name: "Ramayana", logo: ramayanaLogo },
	{ name: "Plaza Balikpapan", logo: plazaLogo },
];

export default function Clients() {
	return (
		<div className={styles.wrapper}>
			<div className={styles.heading}>
				<p className={styles.bigText}>
					We have worked with hundreds of businesses and leading commercial
					facilities to deliver reliable and proven pest solutions for your
					environments.
				</p>
			</div>

			<div className={styles.main}>
				<p className={styles.mainParagraph}>Clients we've worked with</p>

				<div className={styles.clientList}>
					{clients.map((client, index) => (
						<div className={styles.outerBorder} key={index}>
							<div className={styles.innerBorder}>
								<img src={client.logo} alt={client.name} />
								<p className={styles.clientName}>{client.name}</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}