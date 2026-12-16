import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Mountain,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useRaces } from "../racesState";

export function HomePage() {
  const { races, loading: racesLoading, error: racesError } = useRaces();
  const nextRace = races[0];

  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(2,6,23,.96), rgba(2,6,23,.72), rgba(2,6,23,.35)), url('https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=1800&q=85')",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-lime-300">
              <Mountain size={15} />
              2026 season is live
            </p>
            <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              Five races.
              <br />
              <span className="text-lime-300">One champion.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Community mountain bike enduro racing built around big terrain,
              good people, and unforgettable trail days.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/registration"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-lime-300 px-7 py-4 text-sm font-black uppercase tracking-wider text-slate-950 transition hover:bg-lime-200"
              >
                Register now <ArrowRight size={18} />
              </Link>
              <Link
                to="/schedule"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                View race schedule
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-6xl grid-cols-2 px-5 py-10 sm:px-8 md:grid-cols-4">
          {[
            ["5", "Race weekends"],
            ["29", "Timed stages"],
            ["4", "Rider categories"],
            ["1", "Shared trail"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="border-l border-slate-200 px-5 first:border-l-0 dark:border-slate-800"
            >
              <p className="text-3xl font-black text-slate-950 dark:text-white">
                {value}
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-20 sm:px-8 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-600 dark:text-lime-300">
                The next race
              </p>
              {racesLoading && <p role="status">Loading the next race...</p>}
              {racesError && (
                <p role="alert">Unable to load the next race: {racesError}</p>
              )}
              {!racesLoading && !racesError && !nextRace && (
                <p role="status">No races are currently scheduled.</p>
              )}
              {nextRace && (
                <>
                  <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
                    {nextRace.name}
                  </h2>
                  <p className="mt-5 max-w-xl leading-7 text-slate-600 dark:text-slate-300">
                    Take on {nextRace.stages} timed stages and a finish line crowd
                    that never misses a rider.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={18} className="text-emerald-500" /> {nextRace.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin size={18} className="text-emerald-500" /> {nextRace.location}
                    </span>
                  </div>
                </>
              )}
            </div>
            <div className="rounded-3xl bg-slate-950 p-8 text-white shadow-2xl shadow-slate-950/10 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-lime-300">
                Race day essentials
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {[
                  [
                    ShieldCheck,
                    "Ride safe",
                    "Medical and marshal teams at every stage.",
                  ],
                  [
                    Users,
                    "Find your crew",
                    "Category starts built for all skill levels.",
                  ],
                  [
                    Mountain,
                    "Ride hard",
                    "Five stages with 1,850 feet of descent.",
                  ],
                ].map(([Icon, title, text]) => (
                  <div key={String(title)}>
                    <Icon size={28} className="text-lime-300" />
                    <h3 className="mt-4 font-bold">{String(title)}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {String(text)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-emerald-500 px-5 py-16 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-950">
              Your season starts here
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Ready to pin on a number?
            </h2>
          </div>
          <Link
            to="/registration"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-black uppercase tracking-wider text-white transition hover:bg-slate-800"
          >
            Register for a race <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
