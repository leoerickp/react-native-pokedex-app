import { pokeApi } from "@/src/config/api/pokeApi";
import { Pokemon } from "@/src/domain/pokemon";
import { PokeAPIPokemon } from "@/src/infrastructure/interfaces/pokeapi.interface";
import { PokemonMapper } from "@/src/infrastructure/mappers/pokemon.mapper";

export const getPokemonById = async (id: number): Promise<Pokemon> => {
  try {
    const url = `/pokemon/${id}`;
    const { data } = await pokeApi.get<PokeAPIPokemon>(url);

    const pokemon = PokemonMapper.pokeApiPokemonToEntity(data);

    return pokemon;
  } catch (error) {
    console.log(error);
    throw new Error(`Pokemon with id ${id} not found`);
  }
};
