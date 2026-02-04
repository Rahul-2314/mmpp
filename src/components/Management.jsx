import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";

const management = [
	{
		name: "N. N. Dubey",
		role: "Managing Proprietor",
		email: "nndubey@mascotmellowpowerproject",
		extra: "---",
		image: "https://via.placeholder.com/120",
	},
	{
		name: "S. P. Dubey",
		role: "Senior Project Manager – Site Operations",
		email: "spdubey@mascotmellowpowerproject",
		extra: "On-ground execution authority",
		image: "https://via.placeholder.com/120",
	},
	{
		name: "Akash Dubey",
		role: "General Manager – Operations & Projects",
		email: "akash.dubey@mascotmellowpowerproject",
		extra: "Remote oversight + strategy",
		image: "https://via.placeholder.com/120",
	},
];

const team = [
	{
		title: "Accounts & Finance Manager",
		name: "Mr. Diwakar Jha",
		image: "https://via.placeholder.com/100",
	},
	{
		title: "Site Supervisor (Civil Works)",
		name: "---",
		image: "https://via.placeholder.com/100",
	},
	{
		title: "Site Supervisor (Electrical Works)",
		name: "---",
		image: "https://via.placeholder.com/100",
	},
	{
		title:
			"Technical Consultant (Project Management- Automation & Automobile Division)",
		name: "Mr. Sk Rehmat",
		image: "https://via.placeholder.com/100",
	},
	{
		title:
			"Technical Consultant (Mechanical Design- Automation & Automobile Division)",
		name: "Mr. Ardhendh Ghosh",
		image: "https://via.placeholder.com/100",
	},
	{
		title:
			"Technical Consultant (Software Development- Automation & Automobile Division)",
		name: "Mr. Afaq Ahmad",
		image: "https://via.placeholder.com/100",
	},
];

export default function ManagementSection() {
	return (
		<section className="py-16 bg-slate-100 px-5">
			<div className="container mx-auto px-6">
				{/* Section Heading */}
				<div className="text-center mb-16">
					<h2 className="text-3xl md:text-4xl font-bold mb-2">
						Management & Team
					</h2>
					<p className="text-slate-600 max-w-xl mx-auto">
						Meet our core management team and key personnel driving operations,
						projects, and technology.
					</p>
				</div>

				{/* Management Cards */}
				<div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
					{management.map((m, i) => (
						<div className="relative" key={i}>
							{/* Background fill with border */}
							<div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-amber-500/20 border-2 border-amber-300 z-0" />

							{/* Card content */}
							<Card className="relative z-10 rounded-3xl overflow-hidden bg-white shadow-md">
								<div className="flex justify-center mt-6">
									<img
										src={m.image}
										alt={m.name}
										className="w-28 h-28 object-cover rounded-full border-4 border-amber-300 shadow-sm"
									/>
								</div>

								<CardContent className="text-center px-6 pt-4 pb-8">
									<h3 className="text-xl font-bold">{m.name}</h3>
									<p className="text-slate-600 text-sm">{m.role}</p>
									{/* Clickable email */}
									{m.email && (
										<p className="text-xs text-slate-400 mt-1">
											<a
												href={`mailto:${m.email}`}
												className="hover:text-blue-500 hover:underline transition-colors duration-200"
											>
												{m.email}
											</a>
										</p>
									)}
									{m.extra && (
										<p className="text-amber-500 text-xs font-medium mt-1">
											{m.extra}
										</p>
									)}
								</CardContent>
							</Card>
						</div>
					))}
				</div>

				{/* Rough Wavy Line */}
				<div className="w-full flex justify-center mb-12">
					<svg
						className="w-11/12 sm:w-3/4 h-8"
						viewBox="0 0 1440 80"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d={Array.from({ length: 100 }, (_, i) => {
								const x = (i * 1440) / 99; // evenly spaced across width
								const y = 40 + 15 * Math.sin((i / 99) * 20 * Math.PI); // 15px amplitude, lots of waves
								return `${i === 0 ? "M" : "L"}${x} ${y}`;
							}).join(" ")}
							stroke="#FBBF24"
							strokeWidth="8"
							fill="transparent"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</div>

				{/* Team Section */}
				<div className="-top-8">
					<h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
						<Users className="w-6 h-6 text-amber-500" />
						Team
					</h3>
					<div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{team.map((t, i) => (
							<div className="relative" key={i}>
								{/* Background fill with border */}
								<div className="absolute -top-3 -left-3 w-full h-full rounded-2xl bg-amber-400/20 border-2 border-amber-300 z-0" />

								<Card className="relative z-10 rounded-2xl overflow-hidden bg-slate-50 shadow-sm">
									<div className="flex justify-center mt-4">
										<img
											src={t.image}
											alt={t.name || t.title}
											className="w-20 h-20 object-cover rounded-full border-2 border-amber-300 shadow-sm"
										/>
									</div>
									<CardContent className="p-5 text-center">
										<h4 className="text-sm font-semibold text-slate-500">
											{t.title}
										</h4>
										{t.name && (
											<p className="text-sm font-medium text-slate-900 mt-1">
												{t.name}
											</p>
										)}
									</CardContent>
								</Card>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
