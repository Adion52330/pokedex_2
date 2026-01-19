export interface Pokemon {
  name: string
  url: string
  types?: string[]
}

export interface PokemonResponse {
  count: number
  next: string | null
  previous: string | null
  results: Pokemon[]
}

export interface PokemonType {
  type: {
    name: string
  }
}

export interface PokemonDetails {
  id: number
  name: string
  height: number
  weight: number
  types: PokemonType[]
  abilities: {
    ability: { name: string }
  }[]
  stats: {
    base_stat: number
    stat: { name: string }
  }[]
}
