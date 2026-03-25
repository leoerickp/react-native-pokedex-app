import { ThemeContextProvider } from "@/src/presentation/context/ThemeContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <ThemeContextProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          headerShadowVisible: false,
        }}
      />
    </ThemeContextProvider>
  );
}
