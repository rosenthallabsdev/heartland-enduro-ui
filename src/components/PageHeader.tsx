type PageHeaderProps = {
  eyebrow: string
  title: string
  description: string
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-emerald-600 dark:text-lime-300">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-6xl dark:text-white">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          {description}
        </p>
      </div>
    </header>
  )
}
