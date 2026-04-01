import type { Info } from "../Types/character"

type Props = {
  info: Info | null
  loading: boolean
  onPrev: () => void
  onNext: () => void
}

export default function Pagination({ info, loading, onPrev, onNext }: Props) {
  return (
    <div className="pagination">
      <button
        onClick={onPrev}
        disabled={!info?.prev || loading}
      >
        Précédent
      </button>

      <button
        onClick={onNext}
        disabled={!info?.next || loading}
      >
        Suivant
      </button>
    </div>
  )
}