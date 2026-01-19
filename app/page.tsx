"use client";

import { useEffect, useState } from "react";
import PokemonCard from "@/components/Card";
import PokemonModal from "@/components/Modal";
import type { Pokemon, PokemonResponse, PokemonDetails } from "@/types/pokemon";
import { useInView } from "react-intersection-observer";

const INITIAL = 30;

const ALL_TYPES = [
  "normal","fire","water","grass","electric","ice","fighting",
  "poison","ground","flying","psychic","bug","rock","ghost",
  "dragon","dark","steel","fairy",
];

const Home = () => {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<PokemonDetails | null>(null);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const { ref, inView } = useInView();

  const loadMorePokemon = async () => {
    if (loading || !hasMore) return;
    setLoading(true);

    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${INITIAL}&offset=${offset}`,
    );
    const data: PokemonResponse = await res.json();

    setPokemon((prev) => [...prev, ...data.results]);
    setHasMore(data.next !== null);
    setOffset((prev) => prev + INITIAL);
    setLoading(false);
  };

  async function openModal(url: string) {
    const res = await fetch(url);
    const data: PokemonDetails = await res.json();
    setSelected(data);
  }

  useEffect(() => {
  if (inView && !loading && hasMore) {
    loadMorePokemon();
  }
}, [inView]);


const handleTypes = (name: string, types: string[]) => {
    setPokemon(prev =>
      prev.map(p =>
        p.name === name ? { ...p, types } : p
      )
    );
  };

  const filteredPokemon = pokemon.filter(p => {
    const matcheSearch = p.name.includes(search.toLowerCase());
    const matcheType =
      !typeFilter || p.types?.includes(typeFilter);

    return matcheSearch && matcheType;
  });

  return (
    <div>
      <main className="min-h-screen bg-linear-to-br from-red-50 to-yellow-50 p-6">
        <h1 className="text-4xl font-bold text-center mb-8">Pokedeks</h1>

        <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search Pokemon"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border"
          />

          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="px-4 py-2 rounded-lg border"
          >
            <option value="">All Types</option>
            {ALL_TYPES.map(t => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {filteredPokemon.map((p) => (
            <PokemonCard
              key={p.name}
              name={p.name}
              url={p.url}
              onClick={() => openModal(p.url)}
              onTypes={handleTypes}
            />
          ))}
        </div>
        <div ref={ref} className="h-10 text-center text-gray-500">
          {loading && "Loading..."}
          {!hasMore && "You caught them all 🎉"}
        </div>
      </main>

      <PokemonModal pokemon={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

export default Home;
