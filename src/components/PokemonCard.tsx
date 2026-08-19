import type { MouseEvent } from "react";
import { Card } from "./Card";
import { usePokedex } from "../contexts/PokedexContext";
import type { PokemonDetail } from "../types/api";

interface PokemonCardProps {
  pokemon: PokemonDetail;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const { state, dispatch } = usePokedex();
  const isFavorite = state.favorites.has(pokemon.name);

  const sprite =
    pokemon.sprites.other?.["official-artwork"]?.front_default ??
    pokemon.sprites.front_default ??
    "";

  function handleFavoriteClick(e: MouseEvent): void {
    e.stopPropagation();
    dispatch({ type: "TOGGLE_FAVORITE", payload: pokemon.name });
  }

  return (
    <Card className={`pokemon-card type-accent-${pokemon.types[0]?.type.name ?? "normal"}`}>
      <button
        className={`favorite-btn ${isFavorite ? "active" : ""}`}
        onClick={handleFavoriteClick}
        aria-label={
          isFavorite ? "Remove from favorites" : "Add to favorites"
        }
      >
        {isFavorite ? "★" : "☆"}
      </button>

      {sprite && <img src={sprite} alt={pokemon.name} className="sprite" />}

      <div className="pokemon-heading">
        <span className="pokemon-number">No. {pokemon.id.toString().padStart(3, "0")}</span>
        <h3 className="pokemon-name">{pokemon.name}</h3>
      </div>

      <div className="type-badges">
        {pokemon.types.map((t) => (
          <span key={t.slot} className={`type-badge type-${t.type.name}`}>
            {t.type.name}
          </span>
        ))}
      </div>

      <div className="stats">
        <span><small>HEIGHT</small>{pokemon.height / 10}m</span>
        <span><small>WEIGHT</small>{pokemon.weight / 10}kg</span>
      </div>
    </Card>
  );
}
