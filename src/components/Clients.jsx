import { motion } from "framer-motion";

export default function Clients() {
	const industry = [
		"Automotive Skill Development Council (ASDC)",
		"Confederation of Indian Industries (CII)",
		"Indexo AI Pvt Ltd",
		"Opshight Pvt Ltd",
		"Encon System Pvt Ltd",
		"Entuple Technologies",
		"SVR Robotics",
		"Robologic India",
		"Hero MotoCorp",
		"Mahindra",
		"Tata",
		"Rockwell Automation",
		"Siemens",
	];

	const academia = [
		"IIT Delhi",
		"Other IITs & NITs",
		"IEM–UEM Group",
		"MIET",
		"ABES Engineering College",
	];

	const itemVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
	};

	return (
		<section className="bg-slate-900 text-white py-16">
			<div className="max-w-5xl mx-auto px-6">
				{/* Heading */}
				<div className="mb-12 text-center">
					<p className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold mb-2">
						Associations
					</p>
					<h2 className="text-3xl md:text-4xl font-extrabold leading-snug">
						Clients & Collaborations
					</h2>
				</div>

				{/* Industry */}
				<div className="mb-12">
					<h3 className="text-slate-400 uppercase tracking-widest text-sm mb-6 text-center">
						Industry
					</h3>
					<div className="flex flex-wrap justify-center gap-6 text-lg font-medium text-slate-200">
						{industry.map((name, index) => (
							<motion.span
								key={name}
								variants={itemVariants}
								initial="hidden"
								whileInView="visible"
								viewport={{ once: true }}
								transition={{ delay: index * 0.05 }}
								className={`
									cursor-pointer hover:text-amber-400 transition-colors duration-300
									text-center
									inline-block
									sm:max-w-full
									${name.length > 25 ? "break-words max-w-[220px]" : ""}
								`}
							>
								{name}
							</motion.span>
						))}
					</div>
				</div>

				{/* Divider */}
				<div className="w-32 h-px bg-slate-700 mx-auto mb-12" />

				{/* Academia */}
				<div>
					<h3 className="text-slate-400 uppercase tracking-widest text-sm mb-6 text-center">
						Academia
					</h3>
					<div className="flex flex-wrap justify-center gap-6 text-lg font-medium text-slate-200">
						{academia.map((name, index) => (
							<motion.span
								key={name}
								variants={itemVariants}
								initial="hidden"
								whileInView="visible"
								viewport={{ once: true }}
								transition={{ delay: index * 0.05 }}
								className={`
									cursor-pointer hover:text-amber-400 transition-colors duration-300
									text-center
									inline-block
									sm:max-w-full
									${name.length > 25 ? "break-words max-w-[220px]" : ""}
								`}
							>
								{name}
							</motion.span>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
