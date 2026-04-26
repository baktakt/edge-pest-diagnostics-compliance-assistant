"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.28em] text-emerald-300">Dog Walk Ventures · Agriculture</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight">Edge Pest Diagnostics + Compliance Assistant</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Auto-generated MVP scaffold for DOG-49. Replace this with the real workflow, but the venture builder has created a working deployable shell.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Card title="Fast start" body="A working Next.js app, ready for iteration." />
          <Card title="Launchable" body="Prepared for GitHub, Vercel, and DWV listing." />
          <Card title="Traceable" body="Linked back to Linear issue DOG-49." />
        </div>
      </div>
    </main>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-slate-400">{body}</p>
    </div>
  );
}
