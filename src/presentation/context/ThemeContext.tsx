import { createContext, PropsWithChildren } from "react";

import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useColorScheme } from "react-native";
import { adaptNavigationTheme } from "react-native-paper";

const { LightTheme, DarkTheme } = adaptNavigationTheme({
  reactNavigationLight: NavigationDefaultTheme,
  reactNavigationDark: NavigationDarkTheme,
});

interface ThemeContextProps {
  isDark: boolean;
  theme: typeof LightTheme;
}

export const ThemeContext = createContext<ThemeContextProps>({
  isDark: false,
  theme: LightTheme,
});

export const ThemeContextProvider = ({ children }: PropsWithChildren) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = isDark ? DarkTheme : LightTheme;

  return (
    <ThemeProvider value={theme}>
      <ThemeContext.Provider value={{ isDark, theme }}>
        {children}
      </ThemeContext.Provider>
    </ThemeProvider>
  );
};
