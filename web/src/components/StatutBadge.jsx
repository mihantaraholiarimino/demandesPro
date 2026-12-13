const STYLES = {
  brouillon: { label: 'Brouillon', classes: 'bg-neutre-soft text-neutre' },
  en_attente: { label: 'En attente', classes: 'bg-attente-soft text-attente' },
  validee: { label: 'Validée', classes: 'bg-succes-soft text-succes' },
  refusee: { label: 'Refusée', classes: 'bg-danger-soft text-danger' },
  annulee: { label: 'Annulée', classes: 'bg-neutre-soft text-neutre' },
}

function StatutBadge({ statut }) {
  const config = STYLES[statut] ?? {
    label: statut,
    classes: 'bg-neutre-soft text-neutre',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${config.classes}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  )
}

export default StatutBadge