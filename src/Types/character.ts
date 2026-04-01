export type Character = {
  id: number
  name: string
  species: string
  status: string
  image: string
  origin: {
    name: string
  }
}

export type Info = {
  count: number
  pages: number
  next: string | null
  prev: string | null
}

export type ApiResponse = {
  info: Info
  results: Character[]
}