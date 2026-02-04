import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Users } from "lucide-react";

export default function Contact() {
	const emails = [
		"info@mascotmellowpowerproject",
		"accounts@mascotmellowpowerproject",
		"hr@mascotmellowpowerproject",
	];

	const customers = [
		"ABB",
		"L&T",
		"Kalpatru India",
		"Gammon India",
		"Oscar Equipments Pvt Ltd",
		"Amiya Constructions",
	];

	return (
		<section className="py-20 bg-slate-900 px-5 text-white">
			<div className="container mx-auto max-w-5xl">
				{/* Heading */}
				<div className="text-center mb-16">
					<h2 className="text-4xl md:text-5xl font-bold mb-4">
						Contact & Company Info
					</h2>
					<p className="text-slate-300 max-w-xl mx-auto">
						Reach out for inquiries, collaborations, or project discussions. We
						are here to help.
					</p>
				</div>

				{/* Company Details Card */}
				<Card className="relative bg-slate-800 border border-amber-500 shadow-xl rounded-3xl overflow-hidden">
					{/* Decorative background like About page */}
					<div className="absolute -top-3 -left-3 w-full h-full rounded-3xl bg-amber-500/20 z-0" />

					<CardContent className="relative z-10 p-8 space-y-6 ">
						{/* Company */}
						<div className="flex items-center gap-3">
							<Users className="w-6 h-6 text-amber-400" />
							<h3 className="text-xl font-bold text-amber-400">
								Mascot Mellow Power Project
							</h3>
						</div>
						<p className="text-slate-300 text-sm">
							15/4 Pk Roy Choudhary 2nd Bye Lane, B. Garden, Howrah, West
							Bengal, India – 711103
						</p>

						{/* Phone */}
						<div className="flex flex-col sm:flex-row gap-4">
							<div className="flex items-center gap-2 text-slate-100">
								<Phone className="w-5 h-5 text-amber-400" />
								Automation & Automobile: 
								<a
									href="tel:+919903932603"
									className="hover:text-amber-300 transition-colors"
								>
									+91 9903932603
								</a>
							</div>
							<div className="flex items-center gap-2 text-slate-100">
								<Phone className="w-5 h-5 text-amber-400" />
								Civil & Electrical:
								<a
									href="tel:+919119616345"
									className="hover:text-amber-300 transition-colors"
								>
									+91 9119616345
								</a>
							</div>
						</div>

						{/* Emails */}
						<div>
							<h4 className="flex items-center gap-2 text-amber-400 font-semibold mb-2">
								<Mail className="w-5 h-5" /> Emails
							</h4>
							<div className="flex flex-wrap gap-3">
								{emails.map((email) => (
									<a
										key={email}
										href={`mailto:${email}`}
										className="px-3 py-1 bg-amber-100/20 rounded-full text-sm text-green-200 hover:bg-amber-500/40 transition-colors"
									>
										{email}
									</a>
								))}
							</div>
						</div>

						{/* Current Customers */}
						<div>
							<h4 className="flex items-center gap-2 text-amber-400 font-semibold mb-2">
								<Users className="w-5 h-5" /> Current Customers
							</h4>
							<div className="flex flex-wrap gap-3">
								{customers.map((c) => (
									<span
										key={c}
										className="px-3 py-1 bg-slate-700 rounded-full text-sm text-slate-200"
									>
										{c}
									</span>
								))}
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</section>
	);
}
