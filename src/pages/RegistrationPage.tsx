import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { CheckCircle2, Info } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { Waiver } from "../components/Waiver";
import type { WaiverData } from "../data";
import { useRaces } from "../racesState";
import { fetchWaivers } from "../waivers";

type RegistrationForm = {
  name: string;
  email: string;
  race: string;
  category: string;
};

const initialForm: RegistrationForm = {
  name: "",
  email: "",
  race: "",
  category: "",
};

const initialWaiver = {
  guardianName: "",
  signature: "",
  accepted: false,
};

type WaiversState = {
  adult: WaiverData | null;
  minor: WaiverData | null;
  loading: boolean;
  error: string | null;
};

const initialWaivers: WaiversState = {
  adult: null,
  minor: null,
  loading: true,
  error: null,
};

export function RegistrationPage() {
  const { races, loading: racesLoading, error: racesError } = useRaces();
  const [form, setForm] = useState(initialForm);
  const [waiver, setWaiver] = useState(initialWaiver);
  const [submitted, setSubmitted] = useState(false);
  const [waivers, setWaivers] = useState(initialWaivers);

  useEffect(() => {
    let active = true;

    fetchWaivers()
      .then(({ adult, minor }) => {
        if (active) {
          setWaivers({ adult, minor, loading: false, error: null });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setWaivers({
            adult: null,
            minor: null,
            loading: false,
            error:
              error instanceof Error
                ? error.message
                : "Unable to load waivers.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Join the series"
        title="Register for race day"
        description="Choose a race, select your category, and get on the start list. This demo stores no personal information."
      />
      <section className="bg-slate-50 px-5 py-16 sm:px-8 dark:bg-slate-900">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_360px]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-950">
            {submitted ? (
              <div role="status" className="py-12 text-center">
                <CheckCircle2 size={52} className="mx-auto text-emerald-500" />
                <h2 className="mt-6 text-3xl font-black text-slate-950 dark:text-white">
                  Registration received!
                </h2>
                <p className="mx-auto mt-4 max-w-lg leading-7 text-slate-600 dark:text-slate-300">
                  Thanks, {form.name}. Your demo registration for {form.race} is
                  ready for review.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initialForm);
                    setWaiver(initialWaiver);
                  }}
                  className="mt-8 rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white dark:bg-white dark:text-slate-950"
                >
                  Register another rider
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                    Rider name
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      placeholder="Alex Rider"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                    Email
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      placeholder="alex@example.com"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                    Race
                    <select
                      required
                      disabled={racesLoading || races.length === 0}
                      name="race"
                      value={form.race}
                      onChange={handleChange}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    >
                      <option value="">Choose a race</option>
                      {races.map((race) => (
                        <option key={race.name} value={race.name}>
                          {race.name} - {race.date}
                        </option>
                      ))}
                    </select>
                    {racesLoading && <span role="status">Loading races...</span>}
                    {racesError && (
                      <span role="alert">Unable to load races: {racesError}</span>
                    )}
                    {!racesLoading && !racesError && races.length === 0 && (
                      <span>No races are currently available.</span>
                    )}
                  </label>
                  <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                    Category
                    <select
                      required
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    >
                      <option value="">Choose a category</option>
                      <option>Pro</option>
                      <option>Expert</option>
                      <option>Sport</option>
                      <option>Junior</option>
                    </select>
                  </label>
                </div>
                <label className="mt-6 flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <input
                    required
                    type="checkbox"
                    className="mt-1 size-4 accent-emerald-500"
                  />
                  I have read the race rules and agree to follow the rider code
                  of conduct.
                </label>
                {waivers.loading && (
                  <p role="status" className="mt-8 text-sm text-slate-600 dark:text-slate-300">
                    Loading waivers...
                  </p>
                )}
                {waivers.error && (
                  <p role="alert" className="mt-8 text-sm text-red-600 dark:text-red-400">
                    {waivers.error}
                  </p>
                )}
                {!waivers.loading && !waivers.error && (
                  <Waiver
                    riderName={form.name}
                    isMinor={form.category === "Junior"}
                    text={
                      form.category === "Junior"
                        ? waivers.minor?.exact_text ?? ""
                        : waivers.adult?.exact_text ?? ""
                    }
                    guardianName={waiver.guardianName}
                    signature={waiver.signature}
                    accepted={waiver.accepted}
                    onGuardianNameChange={(guardianName) =>
                      setWaiver((current) => ({ ...current, guardianName }))
                    }
                    onSignatureChange={(signature) =>
                      setWaiver((current) => ({ ...current, signature }))
                    }
                    onAcceptedChange={(accepted) =>
                      setWaiver((current) => ({ ...current, accepted }))
                    }
                  />
                )}
                <button
                  type="submit"
                  disabled={waivers.loading || waivers.error !== null}
                  className="mt-8 w-full rounded-full bg-emerald-500 px-7 py-4 text-sm font-black uppercase tracking-wider text-slate-950 transition hover:bg-emerald-400 sm:w-auto"
                >
                  Submit registration
                </button>
              </form>
            )}
          </div>

          <aside className="h-fit rounded-3xl bg-slate-950 p-8 text-white">
            <Info size={25} className="text-lime-300" />
            <h2 className="mt-5 text-xl font-black">Before you register</h2>
            <ul className="mt-5 grid gap-4 text-sm leading-6 text-slate-300">
              <li>Have a valid helmet and a trail-ready mountain bike.</li>
              <li>Check category age rules before choosing a division.</li>
              <li>Race-day packet pickup opens 90 minutes before starts.</li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
