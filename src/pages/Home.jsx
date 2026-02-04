import Hero from "@/components/Hero";
import About from "@/components/About";
import Divisions from "@/components/Divisions";
import Management from "@/components/Management";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";


export default function Home() {
	return (
		<main className="flex flex-col">
			<Hero />
			<About />
			<Divisions />
			<Clients />
			<Management />
			<Contact />
		</main>
	);
}
