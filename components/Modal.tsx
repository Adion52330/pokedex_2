"use client";

import Type from "./Type"
import { PokemonDetails } from "@/types/pokemon"

interface Props {
  pokemon: PokemonDetails | null
  onClose: () => void
}

const Modal = ({ pokemon, onClose }: Props) => {
    if (!pokemon) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 text-xl"
        >
          ✕
        </button>

        <img
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
          className="mx-auto h-32 w-32"
          alt={pokemon.name}
        />

        <h2 className="text-2xl font-bold capitalize text-center">
          {pokemon.name}
        </h2>

        <div className="flex justify-center gap-2 mt-3">
          {pokemon.types.map(t => (
            <Type key={t.type.name} type={t.type.name} />
          ))}
        </div>

        <div className="mt-4 space-y-2 text-sm">
          <p><b>Height:</b> {pokemon.height}</p>
          <p><b>Weight:</b> {pokemon.weight}</p>

          <p>
            <b>Abilities:</b>{" "}
            {pokemon.abilities.map(a => a.ability.name).join(", ")}
          </p>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold mb-2">Stats</h3>
          {pokemon.stats.map(s => (
            <div key={s.stat.name} className="text-sm">
              {s.stat.name}: {s.base_stat}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Modal