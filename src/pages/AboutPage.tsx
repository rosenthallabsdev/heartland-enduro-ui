import { Handshake, Heart, Mountain, Target } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { sponsors } from '../data'

export function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="About & sponsors"
        description="A rider-built enduro series connecting communities, trails, and the people who care for both."
      />
      <section className="bg-slate-50 px-5 py-16 sm:px-8 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <article className="rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
              <Mountain size={36} className="text-lime-300" />
              <h2 className="mt-6 text-3xl font-black">Built for the long way down.</h2>
              <p className="mt-5 leading-8 text-slate-300">
                Heartland Enduro Series started with a simple idea: create race weekends that feel
                as good at the finish line as they do on the trail. We bring together local clubs,
                land managers, volunteers, and racers to build a season that supports the places
                we ride.
              </p>
              <p className="mt-5 leading-8 text-slate-300">
                Every round is designed to be challenging, welcoming, and memorable - whether
                you are chasing an overall title or riding your first timed stage.
              </p>
            </article>

            <div className="grid gap-5">
              {[
                [Target, 'Community first', 'Local trail groups help shape every venue.'],
                [Heart, 'Ride with respect', 'We protect access through stewardship and leave-no-trace practices.'],
                [Handshake, 'Grow together', 'Our partners make safer, better race weekends possible.'],
              ].map(([Icon, title, text]) => (
                <div key={String(title)} className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
                  <Icon size={24} className="text-emerald-500" />
                  <h3 className="mt-4 font-black text-slate-950 dark:text-white">{String(title)}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{String(text)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-600 dark:text-lime-300">2026 partners</p>
            <h2 className="mt-4 text-3xl font-black text-slate-950 dark:text-white">Supported by people who ride.</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {sponsors.map((sponsor) => (
                <article key={sponsor.name} className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
                  <div className={`grid size-12 place-items-center rounded-2xl ${sponsor.color} text-sm font-black text-white`}>
                    {sponsor.name.slice(0, 2).toUpperCase()}
                  </div>
                  <h3 className="mt-5 font-black text-slate-950 dark:text-white">{sponsor.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{sponsor.type}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
