import {
  getPokemonsByIds,
  getPokemonsNameWithId,
} from "@/src/actions/pokemons";
import { globalTheme } from "@/src/config/theme/global-theme";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { FlatList, View } from "react-native";
import { ActivityIndicator, TextInput } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PokemonCard } from "../../components/pokemons/PokemonCard";
import { FullScreenLoader } from "../../components/ui/FullScreenKiader";
import { useDebounceValue } from "../../hooks/useDebounceValue";

export const SearchScreen = () => {
  const [term, setTerm] = useState("");

  const debouncedValue = useDebounceValue(term, 500);

  const { top } = useSafeAreaInsets();

  const { data: pokemonNameList = [], isLoading } = useQuery({
    queryKey: ["pokemons", "all"],
    queryFn: () => getPokemonsNameWithId(),
  });

  const pokemonsNameIdList = useMemo(() => {
    if (!isNaN(Number(debouncedValue))) {
      const pokemon = pokemonNameList.find(
        (pokemon) => pokemon.id === Number(debouncedValue),
      );
      return pokemon ? [pokemon] : [];
    }

    if (debouncedValue.length === 0) return [];

    if (debouncedValue.length < 3) return [];

    return pokemonNameList.filter((pokemon) =>
      pokemon.name.includes(debouncedValue.toLocaleLowerCase()),
    );
  }, [pokemonNameList, debouncedValue]);

  const { data: pokemons = [], isLoading: isLoadingPokemons } = useQuery({
    queryKey: ["pokemons", "by", pokemonsNameIdList],
    queryFn: () =>
      getPokemonsByIds(pokemonsNameIdList.map((pokemon) => pokemon.id)),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  if (isLoading) {
    return <FullScreenLoader />;
  }
  return (
    <View style={[globalTheme.globalMargin, { marginTop: top + 10 }]}>
      <TextInput
        placeholder="Search Pokemon"
        mode="flat"
        autoFocus
        autoCorrect={false}
        onChangeText={setTerm}
        value={term}
      />
      {isLoadingPokemons && (
        <ActivityIndicator style={{ paddingTop: 20 }} size={"large"} />
      )}

      <FlatList
        data={pokemons}
        keyExtractor={(pokemon, index) => `${pokemon.id}-${index}`}
        numColumns={2}
        style={{ paddingTop: top + 20 }}
        renderItem={({ item }) => <PokemonCard pokemon={item} />}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={<View style={{ height: 120 }} />}
      />
    </View>
  );
};
