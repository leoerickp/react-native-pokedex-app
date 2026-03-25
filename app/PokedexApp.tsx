import { StackNavigator } from "@/src/presentation/navigation/StackNavigator";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PaperProvider } from "react-native-paper";

const queryClient = new QueryClient();

export default function PokedexApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider>
        <StackNavigator />
      </PaperProvider>
    </QueryClientProvider>
  );
}
