import { useEffect, useState } from "react";

export function useDevice() {
	const getDevice = () => ({
		isMobile: window.innerWidth <= 768,
		isTablet: window.innerWidth > 768 && window.innerWidth <= 1024,
		isDesktop: window.innerWidth > 1024,
	});

	const [device, setDevice] = useState(getDevice);

	useEffect(() => {
		const handleResize = () => setDevice(getDevice());

		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	return device;
}