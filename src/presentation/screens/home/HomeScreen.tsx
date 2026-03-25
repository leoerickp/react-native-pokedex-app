import { getPokemons } from "@/src/actions/pokemons";
import { globalTheme } from "@/src/config/theme/global-theme";
import { StackScreenProps } from "@react-navigation/stack";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { FlatList, StyleSheet, View } from "react-native";
import { FAB, Text, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PokemonCard } from "../../components/pokemons/PokemonCard";
import { FullScreenLoader } from "../../components/ui/FullScreenKiader";
import { PokeballBg } from "../../components/ui/PokeballBg";
import { RootStackParams } from "../../navigation/StackNavigator";

interface Props extends StackScreenProps<RootStackParams, "HomeScreen"> {}

export const HomeScreen = ({ navigation }: Props) => {
  const { top } = useSafeAreaInsets();

  const queryClient = useQueryClient();

  const theme = useTheme();

  //! Es una forma radicional de una petición http
  // const { data: pokemons = [], isLoading } = useQuery({
  //   queryKey: ["pokemons"],
  //   queryFn: () => getPokemons(0, 20),
  //   staleTime: 1000 * 60 * 60, // 1 hour
  // });

  const { data, isLoading, fetchNextPage } = useInfiniteQuery({
    queryKey: ["pokemons", "infinite"],
    initialPageParam: 0,
    queryFn: async (params) => {
      const pokemons = await getPokemons(params.pageParam);

      pokemons.forEach((pokemon) => {
        queryClient.setQueryData(["pokemon", pokemon.id], pokemon);
      });

      return pokemons;
    },
    getNextPageParam: (lastPage, pages) => pages.length,
    staleTime: 1000 * 60 * 60, // 1 hour
  });

  if (isLoading) {
    return <FullScreenLoader />;
  }

  return (
    <View style={globalTheme.globalMargin}>
      <PokeballBg style={styles.imgPosition} />
      <FlatList
        data={data?.pages.flat() ?? []}
        keyExtractor={(pokemon, index) => `${pokemon.id}-${index}`}
        numColumns={2}
        style={{ paddingTop: top + 20 }}
        ListHeaderComponent={() => <Text variant="displayMedium">Pokédex</Text>}
        renderItem={({ item }) => <PokemonCard pokemon={item} />}
        onEndReachedThreshold={0.6}
        onEndReached={() => fetchNextPage()}
        showsVerticalScrollIndicator={false}
      />

      <FAB
        label="Search"
        icon="magnify"
        mode="elevated"
        color={theme.dark ? "black" : "white"}
        style={[globalTheme.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.push("SearchScreen")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  imgPosition: {
    position: "absolute",
    top: -100,
    right: -100,
  },
});
