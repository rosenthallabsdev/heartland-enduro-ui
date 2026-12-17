import { CalendarDays, Clock3, Flag, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { useRaces } from '../context/racesState'

export function SchedulePage() {
  const { races, loading, error } = useRaces()

  return (
    <>
      <PageHeader
        eyebrow="2026 race calendar"
        title="The schedule"
        description="Five race weekends, five distinct landscapes, and a season-long battle for the series crown."
      />
      <section className="bg-slate-50 px-5 py-16 sm:px-8 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl">
          {loading && <p role="status">Loading races...</p>}
          {error && <p role="alert">Unable to show the race schedule: {error}</p>}
          {!loading && !error && races.length === 0 && (
            <p role="status">No races are currently scheduled.</p>
          )}
          {!loading && !error && races.length > 0 && <div className="grid gap-5">
            {races.map((race, index) => (
              <article
                key={race.name}
                className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-[180px_1fr_auto] dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-center justify-center bg-emerald-500 p-6 text-slate-950 md:flex-col">
                  <span className="text-xs font-black uppercase tracking-[0.2em]">Round</span>
                  <span className="ml-3 text-4xl font-black md:ml-0 md:mt-2">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl font-black text-slate-950 dark:text-white">{race.name}</h2>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {race.status}
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-2"><CalendarDays size={17} className="text-emerald-500" /> {race.date}</span>
                    <span className="flex items-center gap-2"><MapPin size={17} className="text-emerald-500" /> {race.location}</span>
                    <span className="flex items-center gap-2"><Flag size={17} className="text-emerald-500" /> {race.stages} timed stages</span>
                  </div>
                </div>
                <div className="flex items-center border-t border-slate-200 p-6 md:border-l md:border-t-0 dark:border-slate-800">
                  <Link
                    to="/registration"
                    className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-wider text-emerald-700 hover:text-emerald-500 dark:text-lime-300"
                  >
                    Register <Clock3 size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>}

          <aside className="mt-10 rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-lime-300">Series pass</p>
                <h2 className="mt-3 text-3xl font-black">Save on every race weekend.</h2>
                <p className="mt-3 text-slate-400">One pass covers all five rounds and includes a 2026 series jersey.</p>
              </div>
              <Link to="/registration" className="inline-flex shrink-0 items-center justify-center rounded-full bg-lime-300 px-7 py-4 text-sm font-black uppercase tracking-wider text-slate-950">
                Get the series pass
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
