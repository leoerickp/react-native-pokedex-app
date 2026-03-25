import { pokeApi } from "@/src/config/api/pokeApi";
import { PokeApiResponse } from "@/src/infrastructure/interfaces/pokeapi.interface";

export const getPokemonsNameWithId = async () => {
  const url = `pokemon?limit=1000`;
  const { data } = await pokeApi.get<PokeApiResponse>(url);

  return data.results.map((info) => ({
    id: Number(info.url.split("/")[6]),
    name: info.name,
  }));
};
