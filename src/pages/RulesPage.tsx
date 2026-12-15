import { CheckCircle2, FileText, ShieldCheck } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { categories } from '../data'

const rules = [
  ['Helmet required', 'A properly fitted, ASTM-approved helmet must be worn on every timed stage.'],
  ['Start order', 'Riders start at their assigned time and must remain in the start chute until released.'],
  ['Trail respect', 'Stay on the marked route, yield to other trail users, and leave no trace.'],
  ['Mechanical assistance', 'Riders may receive neutral support only at designated assistance zones.'],
  ['Safety incidents', 'Stop and assist any rider in danger, then notify a marshal at the next stage.'],
]

export function RulesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Race standards"
        title="Rules & categories"
        description="Simple rules, clear categories, and a shared commitment to safe, respectful racing."
      />
      <section className="bg-slate-50 px-5 py-16 sm:px-8 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 md:grid-cols-2">
            {categories.map((category) => (
              <article key={category.name} className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-2xl font-black text-slate-950 dark:text-white">{category.name}</h2>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-lime-300">
                    Ages {category.ages}
                  </span>
                </div>
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{category.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center gap-3">
                <FileText className="text-emerald-500" />
                <h2 className="text-2xl font-black text-slate-950 dark:text-white">Race rules</h2>
              </div>
              <div className="mt-6 grid gap-3">
                {rules.map(([title, text]) => (
                  <details key={title} className="group rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                    <summary className="cursor-pointer list-none font-bold text-slate-950 dark:text-white">
                      <span className="flex items-center gap-3">
                        <CheckCircle2 size={18} className="text-emerald-500" />
                        {title}
                      </span>
                    </summary>
                    <p className="mt-4 pl-8 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
                  </details>
                ))}
              </div>
            </div>

            <aside className="h-fit rounded-3xl bg-emerald-500 p-8 text-slate-950">
              <ShieldCheck size={32} />
              <h2 className="mt-5 text-2xl font-black">Rider code</h2>
              <p className="mt-4 leading-7">
                Race hard, help others, respect the land, and leave every venue better than you found it.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
