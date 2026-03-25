import axios from "axios";

export const pokeApi = axios.create({
  baseURL: "https://pokeapi.co/api/v2",
});

pokeApi.defaults.headers.common["Accept"] = "application/json";
pokeApi.defaults.headers.common["Content-Type"] = "application/json";
