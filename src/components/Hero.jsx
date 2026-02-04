"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
	const [heroEl, setHeroEl] = useState(null);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		if (!heroEl) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				setScrolled(!entry.isIntersecting);
			},
			{ threshold: 0.15 },
		);

		observer.observe(heroEl);
		return () => observer.disconnect();
	}, [heroEl]);

	return (
		<>
			{/* NAVBAR */}
			<header
				className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
					scrolled
						? "bg-slate-900/95 backdrop-blur-md shadow-lg"
						: "bg-transparent"
				}`}
			>
				<nav className="w-full px-8 py-5 flex items-center justify-between">
					<h1 className="text-white font-extrabold text-3xl tracking-wide cursor-pointer transition-transform duration-300 hover:scale-105">
						Mascot<span className="text-amber-500">.</span>
					</h1>

					<div className="hidden md:flex gap-8 text-sm font-semibold pr-14">
						{["Home", "About", "Projects", "Contact"].map((item) => (
							<a
								key={item}
								href="#"
								className="relative group text-white hover:text-amber-400 transition"
							>
								{item}
								<span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-amber-400 transition-all duration-300 group-hover:w-full" />
							</a>
						))}
					</div>
				</nav>
			</header>

			{/* HERO */}
			<div
				ref={setHeroEl}
				className="relative w-screen h-[100svh] overflow-hidden"
			>
				<video
					autoPlay
					muted
					loop
					playsInline
					preload="auto"
					className="absolute inset-0 w-full h-full object-cover"
				>
					<source src="/Videos/engineering.mp4" type="video/mp4" />
				</video>

				<div className="absolute inset-0 bg-black/65" />

				<div className="relative z-10 h-full flex items-center">
					<div className="w-full px-8 md:px-24">
						<motion.div
							initial={{ opacity: 0, y: 24 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, ease: "easeOut" }}
							className="max-w-3xl pt-24"
						>
							<div className="w-16 h-1 bg-amber-500 mb-6" />

							<h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-snug text-white mb-6">
								Engineering Projects That <br />
								<span className="text-amber-500">Stand the Test of Time</span>
							</h1>

							<p className="text-base md:text-lg text-slate-200 max-w-xl mb-10">
								20+ years of excellence in Civil Construction, Electrical Works,
								and Automation & Automobile R&D across India.
							</p>

							<div className="flex gap-4">
								<Button
									size="lg"
									className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold"
								>
									Our Projects
								</Button>

								<Button
									size="lg"
									variant="outline"
									className="border-white/70 text-slate-900 hover:bg-white hover:text-slate-900"
								>
									Contact Us
								</Button>
							</div>
						</motion.div>
					</div>
				</div>
			</div>
		</>
	);
}
