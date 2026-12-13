const COULEURS = {
  primary: 'bg-primary-soft text-primary',
  neutre: 'bg-neutre-soft text-neutre',
  attente: 'bg-attente-soft text-attente',
  succes: 'bg-succes-soft text-succes',
}

function StatCard({ titre, valeur, description, icone: Icone, couleur = 'primary' }) {
  return (
    <div className="rounded-xl border border-line bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <p className="text-muted">{titre}</p>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${COULEURS[couleur]}`}
        >
          {Icone && <Icone size={18} />}
        </span>
      </div>

      <div className="mt-3 flex items-end gap-3">
        <span className="whitespace-nowrap text-4xl font-semibold leading-none">{valeur}</span>
        <span className="pb-0.5 text-xs text-muted">{description}</span>
      </div>
    </div>
  )
}

export default StatCard