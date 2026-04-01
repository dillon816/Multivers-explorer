import { useEffect, useRef, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { getCharacter } from "../services/charactereApi"
import type { Character } from "../Types/character"
import EvaluationForm from "../components/EvaluationForm"

export default function CharacterDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [character, setCharacter] = useState<Character | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [formData, setFormData] = useState<Record<string, string> | null>(null)

  useEffect(() => {
    if (!id) return

    async function load() {
      try {
        setLoading(true)
        setError(null)

        const data = await getCharacter(id!)
        setCharacter(data)
      } catch {
        setError("Une erreur est survenue, réessayez.")
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [id])

  function handleFormSubmit(values: Record<string, string>) {
    setFormData(values)
    dialogRef.current?.showModal()
  }

  function handleCloseDialog() {
    dialogRef.current?.close()
  }

  if (loading) return <p>Chargement...</p>
  if (error) return <p className="error">{error}</p>
  if (!character) return null

  return (
    <div className="detail-page">
      <Link to="/">← Retour</Link>

      <div className="detail-header">
        <img src={character.image} alt={character.name} />
        <div className="detail-info">
          <h1>{character.name}</h1>
          <p>Statut : {character.status}</p>
          <p>Espèce : {character.species}</p>
          <p>Origine : {character.origin.name}</p>
        </div>
      </div>

      <section className="evaluation">
        <h2>Laisser une note sur ce personnage</h2>
        <EvaluationForm onSubmit={handleFormSubmit} />
      </section>

      <dialog ref={dialogRef} className="modal">
        {formData && (
          <div>
            <h3>Évaluation envoyée !</h3>
            <p>Nom : {formData.name}</p>
            <p>Email : {formData.email}</p>
            <p>Note : {formData.note}/5</p>
            {formData.comment && <p>Commentaire : {formData.comment}</p>}
            <button onClick={handleCloseDialog}>Fermer</button>
          </div>
        )}
      </dialog>
    </div>
  )
}