import type { ApiResponse, Character } from "../Types/character"

const BASE_URL = "https://rickandmortyapi.com/api/character"

export async function getCharacters(page: number): Promise<ApiResponse> {
  const res = await fetch(`${BASE_URL}?page=${page}`)
  if (!res.ok) throw new Error(`Erreur ${res.status}`)
  return res.json()
}

export async function getCharacter(id: string): Promise<Character> {
  const res = await fetch(`${BASE_URL}/${id}`)
  if (!res.ok) throw new Error(`Erreur ${res.status}`)
  return res.json()
}