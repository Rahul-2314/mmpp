import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Building2, Cpu, Car } from "lucide-react";

const divisions = [
	{
		title: "Electrical Works",
		icon: <Zap className="w-10 h-10 text-white" />,
		description:
			"Specializing in Power-station establishment and rural electrification across remote India.",
		items: ["Power-station Establishment", "Remote Village Electrification"],
		bg: "bg-gradient-to-tr from-amber-500 to-yellow-400",
	},
	{
		title: "Civil Constructions",
		icon: <Building2 className="w-10 h-10 text-white" />,
		description:
			"Two decades of expertise in building construction and underground infrastructure.",
		items: ["Building Construction", "Underground Water Pipelines"],
		bg: "bg-gradient-to-tr from-sky-500 to-cyan-400",
	},
	{
		title: "Automation & AI",
		icon: <Cpu className="w-10 h-10 text-white" />,
		description:
			"Pushing Industry 4.0 boundaries with advanced robotics and AI/ML solutions.",
		items: ["Industrial Automation", "IIOT & Robotics", "AI & ML"],
		bg: "bg-gradient-to-tr from-purple-500 to-pink-500",
	},
	{
		title: "Automobile R&D",
		icon: <Car className="w-10 h-10 text-white" />,
		description:
			"Development in Sports ATVs, Low-speed Electric Vehicles, and Autonomous systems.",
		items: ["Sports ATVs", "Electric Vehicles", "Autonomous Vehicles"],
		bg: "bg-gradient-to-tr from-green-500 to-lime-400",
	},
];

export default function Divisions() {
	return (
		<div className="bg-slate-50 font-sans text-slate-900 mx-8">
			<section className="py-20">
				<div className="container mx-auto px-6">
					<div className="text-center max-w-2xl mx-auto mb-16">
						<h2 className="text-4xl font-bold mb-4">Projects & Divisions</h2>
						<p className="text-slate-500">
							Leveraging field expertise to deliver critical infrastructure and
							cutting-edge technology.
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
						{divisions.map((div, i) => (
							<Card
								key={i}
								className="group border-none rounded-3xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
							>
								{/* Icon */}
								<div
									className={`p-6 flex items-center justify-center ${div.bg}`}
								>
									{div.icon}
								</div>

								<CardContent className="p-6">
									<CardHeader className="p-0 mb-4">
										<CardTitle className="text-xl font-bold">
											{div.title}
										</CardTitle>
									</CardHeader>

									<p className="text-slate-600 text-sm mb-6 leading-relaxed">
										{div.description}
									</p>

									{/* Tags */}
									<div className="flex flex-wrap gap-2">
										{div.items.map((item, j) => (
											<span
												key={j}
												className="bg-slate-100 text-slate-700 py-1 px-3 rounded-full text-xs font-semibold hover:bg-amber-100 transition"
											>
												{item}
											</span>
										))}
									</div>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>
		</div>
	);
}
