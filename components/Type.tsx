const colors: Record<string, string> = {
  fire: "bg-red-500",
  water: "bg-blue-500",
  grass: "bg-green-500",
  electric: "bg-yellow-400",
  poison: "bg-purple-500",
  flying: "bg-indigo-400",
  bug: "bg-lime-500",
  normal: "bg-gray-400",
  ground: "bg-yellow-600",
  fairy: "bg-pink-400",
  fighting: "bg-orange-600",
  psychic: "bg-pink-600",
  rock: "bg-stone-500",
  ghost: "bg-violet-600",
  ice: "bg-cyan-400",
  dragon: "bg-indigo-700",
  steel: "bg-slate-500",
  dark: "bg-zinc-700",
}

export default function Type({ type }: { type: string }) {
  return (
    <span
      className={`px-2 py-1 rounded-full text-xs text-white capitalize ${colors[type] ?? "bg-gray-500"}`}
    >
      {type}
    </span>
  )
}
