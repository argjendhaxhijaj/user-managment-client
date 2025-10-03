import { MD3LightTheme as DefaultTheme } from "react-native-paper";

export const spacing = {
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 24,
  xxl: 32,
};

export const theme = {
  ...DefaultTheme,
  roundness: 5,
  colors: {
    ...DefaultTheme.colors,
    primary: "#7C4DFF",
    secondary: "#B388FF",
    background: "#F5F0FF",
    surface: "#FFFFFF",
    error: "#E53935",
    outline: "#D9CCFF",
  },
};

export default theme;
