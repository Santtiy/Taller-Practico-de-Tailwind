export default function Home() {
	return (
		<main className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
			<section className="flex flex-col gap-8 md:flex-row">
				{/* Card oscura */}
				<article className="w-80 rounded-3xl bg-slate-950 text-slate-50 shadow-xl shadow-slate-950/70 p-6 flex flex-col gap-5">
					{/* Imagen superior */}
					<div className="relative h-32 w-full overflow-hidden rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-orange-400">
						{/* Avatar */}
						<div className="absolute -bottom-7 left-5 h-16 w-16 rounded-full overflow-hidden ring-4 ring-slate-950 bg-slate-800" />

						{/* Tag */}
						<div className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-slate-900/70 px-3 py-1 text-xs">
							<span className="h-2 w-2 rounded-full bg-sky-400" />
							<span className="font-medium">Things</span>
						</div>
					</div>

					{/* Texto principal */}
					<div className="pt-3 flex items-start justify-between gap-4">
						<div>
							<h2 className="text-lg font-semibold">Liam O&apos;Connor</h2>
							<p className="text-xs text-slate-400">Visual Artist</p>
						</div>

						<button
							className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-200"
							aria-label="Guardar card"
						>
							<span className="text-lg">⋯</span>
						</button>
					</div>

					{/* Stats */}
					<div className="flex items-center justify-between text-xs">
						<div className="flex items-center gap-2">
							<span className="text-yellow-400 text-base">★</span>
							<div>
								<p className="text-sm font-semibold">5.0</p>
								<p className="text-[11px] text-slate-400">Rating</p>
							</div>
						</div>

						<div className="flex items-center gap-2">
							<span className="h-2 w-2 rounded-sm bg-sky-400" />
							<div>
								<p className="text-sm font-semibold">$99</p>
								<p className="text-[11px] text-slate-400">hours</p>
							</div>
						</div>

						<div className="flex items-center gap-2">
							<span className="h-2 w-2 rounded-full bg-purple-400" />
							<div>
								<p className="text-sm font-semibold">12</p>
								<p className="text-[11px] text-slate-400">Month</p>
							</div>
						</div>
					</div>

					{/* Botón */}
					<button className="mt-3 w-full rounded-full bg-sky-500 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-sky-500/60">
						Get in Touch
					</button>
				</article>

				{/* Card clara */}
				<article className="w-80 rounded-3xl bg-white text-slate-900 shadow-xl shadow-slate-900/20 p-6 flex flex-col gap-5">
					{/* Imagen superior */}
					<div className="relative h-32 w-full overflow-hidden rounded-2xl bg-gradient-to-tr from-orange-400 via-pink-500 to-yellow-300">
						{/* Avatar */}
						<div className="absolute -bottom-7 left-5 h-16 w-16 rounded-full overflow-hidden ring-4 ring-white bg-slate-200" />

						{/* Tag */}
						<div className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs shadow-sm">
							<span className="h-2 w-2 rounded-full bg-amber-400" />
							<span className="font-medium">Sketch</span>
						</div>
					</div>

					{/* Texto principal */}
					<div className="pt-3 flex items-start justify-between gap-4">
						<div>
							<h2 className="text-lg font-semibold">Alex Turner</h2>
							<p className="text-xs text-slate-500">Creative Director</p>
						</div>

						<button
							className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500"
							aria-label="Guardar card"
						>
							<span className="text-lg">⋯</span>
						</button>
					</div>

					{/* Stats */}
					<div className="flex items-center justify-between text-xs">
						<div className="flex items-center gap-2">
							<span className="text-yellow-400 text-base">★</span>
							<div>
								<p className="text-sm font-semibold">5.0</p>
								<p className="text-[11px] text-slate-500">Rating</p>
							</div>
						</div>

						<div className="flex items-center gap-2">
							<span className="h-2 w-2 rounded-sm bg-sky-500" />
							<div>
								<p className="text-sm font-semibold">$150</p>
								<p className="text-[11px] text-slate-500">hours</p>
							</div>
						</div>

						<div className="flex items-center gap-2">
							<span className="h-2 w-2 rounded-full bg-purple-500" />
							<div>
								<p className="text-sm font-semibold">24</p>
								<p className="text-[11px] text-slate-500">Month</p>
							</div>
						</div>
					</div>

					{/* Botón */}
					<button className="mt-3 w-full rounded-full border border-slate-200 bg-slate-50 py-3 text-sm font-semibold text-slate-900 shadow-sm">
						Get in Touch
					</button>
				</article>
			</section>
		</main>
	);
}

