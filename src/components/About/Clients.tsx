import styles from "./Clients.module.css"

import tribunLogo from "../../assets/clients-logo/logo_tribunkaltim.png"
import djpLogo from "../../assets/clients-logo/logo_djp.png"
import ramayanaLogo from "../../assets/clients-logo/logo_ramayana.png"
import plazaLogo from "../../assets/clients-logo/logo_plazabpn.png"
import bhcLogo from "../../assets/clients-logo/logo_bhc.png"

const clients = [
	{ name: "Tribun Kaltim", logo: tribunLogo },
	{ name: "DJP", logo: djpLogo },
	{ name: "Ramayana", logo: ramayanaLogo },
	{ name: "Plaza Balikpapan", logo: plazaLogo },
	{ name: "Batakan Housing Complex", logo: bhcLogo },
	{ name: "DJP", logo: djpLogo },
	{ name: "Ramayana", logo: ramayanaLogo },
	{ name: "Plaza Balikpapan", logo: plazaLogo },
]

export default function Clients() {
	return (
		<div className={styles.wrapper}>
			<div className={styles.heading}>
				<p className={styles.textLeft}>Clients we've worked with</p>
				<p className={styles.textRight}>We have worked with hundreds of businesses and leading commercial facilities to deliver reliable and proven pest solutions for your environments.</p>
			</div>

			<div className={styles.main}>
				<div className={styles.clientList}>
					{clients.map((client, index) => (
						<div className={styles.client} key={index}>
							<img src={client.logo} alt={client.name} />
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
