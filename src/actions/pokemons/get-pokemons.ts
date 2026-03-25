import { pokeApi } from "@/src/config/api/pokeApi";
import { Pokemon } from "@/src/domain/pokemon";
import {
  PokeAPIPokemon,
  PokeApiResponse,
} from "@/src/infrastructure/interfaces/pokeapi.interface";
import { PokemonMapper } from "@/src/infrastructure/mappers/pokemon.mapper";

export const getPokemons = async (
  page: number,
  limit: number = 20,
): Promise<Pokemon[]> => {
  try {
    const url = `/pokemon?offset=${page * limit}&limit=${limit}`;
    const { data } = await pokeApi.get<PokeApiResponse>(url);

    const pokemonPromises = data.results.map((info) => {
      return pokeApi.get<PokeAPIPokemon>(info.url);
    });
    const pokeApiPokemons = await Promise.all(pokemonPromises);

    const pokemonsPromises = pokeApiPokemons.map((item) =>
      PokemonMapper.pokeApiPokemonToEntity(item.data),
    );

    const pokemons = await Promise.all(pokemonsPromises);

    return pokemons;
  } catch (error) {
    console.error("Error fetching pokemons:", error);
    throw error;
  }
};
