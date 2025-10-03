import "react-native-gesture-handler";
import { Provider as PaperProvider } from "react-native-paper";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "./src/redux/store";
import { NavigationContainer } from "@react-navigation/native";
import BottomTabsNavigator from "./src/components/navigation/BottomTabsNavigator";
import { theme } from "./src/theme";

export default function App() {
  return (
    <ReduxProvider store={store}>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <BottomTabsNavigator />
        </NavigationContainer>
      </PaperProvider>
    </ReduxProvider>
  );
}
