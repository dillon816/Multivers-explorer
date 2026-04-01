import { Link } from "react-router-dom"
import type { Character } from "../Types/character"

type Props = {
  character: Character
}

export default function CharacterCard({ character }: Props) {
  return (
    <Link to={`/character/${character.id}`} className="card">
      <img src={character.image} alt={character.name} />
      <h3>{character.name}</h3>
      <p>{character.species}</p>
    </Link>
  )
}