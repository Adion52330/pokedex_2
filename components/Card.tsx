"use client"

import { useEffect, useState } from "react"
import Type from "./Type"

interface Props {
  name: string
  url: string
  onClick: () => void
  onTypes: (name: string, types: string[]) => void;
}

const Card = ({ name, url, onClick, onTypes }:Props) => {
    const [types, setTypes] = useState<string[]>([])

    useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        const fetchedTypes = data.types.map((t: any) => t.type.name);
        setTypes(fetchedTypes);
        onTypes(name, fetchedTypes);
      });
  }, [url]);

  const id = url.split("/").filter(Boolean).pop()
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 text-center"
    >
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        className="mx-auto h-24 w-24"
        alt={name}
      />

      <h3 className="capitalize font-semibold mt-2">
        {name}
      </h3>

      <div className="flex justify-center gap-2 mt-2">
        {types.map(t => (
          <Type key={t} type={t} />
        ))}
      </div>
    </div>
  )
}

export default Card