export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 block bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(168,85,247,0.1),_transparent_55%)]" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-16 px-6 text-center">
        <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.5em] text-slate-200/80">
          Hellow
        </span>
        <div className="flex flex-col items-center gap-6">
          <h1 className="text-balance text-5xl font-semibold leading-tight text-white sm:text-6xl">
            A warm <span className="text-cyan-300">hellow</span> from your new
            Next.js app.
          </h1>
          <p className="text-pretty text-lg text-slate-300 sm:text-xl">
            This minimal page is ready for you to extend. Build something
            memorable, share it with the world, and keep the{" "}
            <span className="font-semibold text-cyan-200">hellow</span> energy
            alive.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            className="rounded-full bg-cyan-400 px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:bg-cyan-300"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
          >
            Explore Docs
          </a>
          <a
            className="rounded-full border border-white/40 px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:border-cyan-300 hover:text-cyan-200"
            href="https://vercel.com/templates"
            target="_blank"
            rel="noreferrer"
          >
            See Templates
          </a>
        </div>
      </main>
    </div>
  );
}
