import { useState } from 'react'
import { Medal, Trophy } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { raceResults, standings } from '../data'
import type { Tab } from '../types/results'

export function ResultsPage() {
  const [tab, setTab] = useState<Tab>('results')
  const rows = tab === 'results' ? raceResults : standings

  return (
    <>
      <PageHeader
        eyebrow="2026 season"
        title="Results & standings"
        description="The latest race times and the season-long points chase, updated after each round."
      />
      <section className="bg-slate-50 px-5 py-16 sm:px-8 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="inline-flex rounded-full bg-slate-200 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setTab('results')}
                className={`rounded-full px-5 py-2 text-sm font-bold transition ${tab === 'results' ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-950 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Latest results
              </button>
              <button
                type="button"
                onClick={() => setTab('standings')}
                className={`rounded-full px-5 py-2 text-sm font-bold transition ${tab === 'standings' ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-950 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Series standings
              </button>
            </div>
            <p className="text-sm font-semibold text-slate-500">
              {tab === 'results' ? 'Prairie Breaker - Round 1' : 'After Round 1'}
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center gap-3 border-b border-slate-200 p-6 dark:border-slate-800">
              {tab === 'results' ? <Medal className="text-emerald-500" /> : <Trophy className="text-emerald-500" />}
              <h2 className="text-xl font-black text-slate-950 dark:text-white">
                {tab === 'results' ? 'Pro Women results' : 'Pro Men standings'}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 dark:bg-slate-900">
                  <tr>
                    <th className="px-6 py-4">Place</th>
                    <th className="px-6 py-4">Rider</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4 text-right">{tab === 'results' ? 'Time' : 'Points'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {rows.map((row) => (
                    <tr key={row.rider} className="text-sm text-slate-700 dark:text-slate-200">
                      <td className="px-6 py-5 font-black text-slate-950 dark:text-white">{row.place}</td>
                      <td className="px-6 py-5 font-bold">{row.rider}</td>
                      <td className="px-6 py-5">{row.category}</td>
                      <td className="px-6 py-5 text-right font-mono font-bold text-emerald-700 dark:text-lime-300">
                        {'time' in row ? row.time : row.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-500">
            Results shown here are sample data for the 2026 season website demonstration.
          </p>
        </div>
      </section>
    </>
  )
}
