import { useEffect, useState } from "react"
import { getCharacters } from "../services/charactereApi"
import type { Character, Info } from "../Types/character"
import CharacterCard from "../components/CharactereCard"
import Pagination from "../components/Pagination"

export default function HomePage() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [info, setInfo] = useState<Info | null>(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError(null)

        const data = await getCharacters(page)
        setCharacters(data.results)
        setInfo(data.info)
      } catch (err) {
        setError("Une erreur est survenue, réessayez.")
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [page])

  return (
    <section>
      <h2>Personnages (page {page})</h2>

      {loading && <p>Chargement...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="grid">
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>

          <Pagination
            info={info}
            loading={loading}
            onPrev={() => setPage((p) => Math.max(1, p - 1))}
            onNext={() => setPage((p) => p + 1)}
          />
        </>
      )}
    </section>
  )
}