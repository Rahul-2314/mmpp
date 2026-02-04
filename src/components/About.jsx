import React from "react";

function About() {
	return (
		<section className="bg-slate-50 py-24 px-8">
			<div className="container mx-auto px-6">
				<div className="grid lg:grid-cols-2 gap-16 items-center">
					{/* TEXT CONTENT */}
					<div>
						<span className="text-amber-600 font-semibold tracking-widest uppercase text-sm">
							About Us
						</span>

						<h2 className="text-4xl md:text-5xl font-extrabold mt-3 mb-6 leading-tight text-slate-900">
							Building Reliable Infrastructure <br />
							<span className="text-amber-500">Across India</span>
						</h2>

						<p className="text-slate-600 leading-relaxed max-w-xl mb-10">
							Mascot Mellow Power Project has been delivering excellence in
							Civil Construction and Electrical Works since 2006. With deep
							on-ground expertise, we successfully execute projects even in the
							most remote and challenging locations across India.
						</p>

						{/* STATS */}
						<div className="grid sm:grid-cols-2 gap-6">
							<div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-amber-500">
								<h4 className="text-2xl font-extrabold text-slate-900">
									20+ Years
								</h4>
								<p className="text-sm text-slate-500 mt-1">
									Industry Experience
								</p>
							</div>

							<div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-amber-500">
								<h4 className="text-2xl font-extrabold text-slate-900">
									PAN India
								</h4>
								<p className="text-sm text-slate-500 mt-1">Project Execution</p>
							</div>
						</div>
					</div>

					{/* IMAGE */}
					<div className="relative">
						{/* Border background filled with color */}
						<div className="absolute -top-6 left-6 -right-6 w-full h-full rounded-2xl bg-slate-700 z-0 border-2 border-amber-500" />

						<img
							src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=900"
							alt="Engineering Site"
							className="relative z-10 rounded-2xl shadow-2xl object-cover w-full h-[420px]"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}

export default About;
