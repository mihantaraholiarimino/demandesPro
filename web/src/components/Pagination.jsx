import { ChevronLeft, ChevronRight } from 'lucide-react'

const boutonClasses =
  'flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-2 text-sm font-medium text-ink hover:bg-page disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white'

function Pagination({ page, lastPage, onChange }) {
  if (lastPage <= 1) {
    return null
  }

  return (
    <nav aria-label="Pagination" className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className={boutonClasses}
      >
        <ChevronLeft size={16} />
        Précédent
      </button>

      <span className="text-sm text-muted">
        Page {page} sur {lastPage}
      </span>

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page >= lastPage}
        className={boutonClasses}
      >
        Suivant
        <ChevronRight size={16} />
      </button>
    </nav>
  )
}

export default Pagination