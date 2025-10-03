import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { IconButton, useTheme } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import UsersScreen from "../../screens/users/UsersScreen";
import AddUserScreen from "../../screens/users/AddUserScreen";
import UserDetailsScreen from "../../screens/users/UserDetailsScreen";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const UsersStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Users" component={UsersScreen} />
      <Stack.Screen
        name="UserDetails"
        component={UserDetailsScreen}
        options={({ navigation }) => ({
          title: "User Details",
          headerLeft: () => (
            <IconButton
              icon="arrow-left"
              size={24}
              onPress={() => navigation.goBack()}
            />
          ),
        })}
      />
    </Stack.Navigator>
  );
};

const AddUserStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="AddUser" component={AddUserScreen} options={{ title: "Add User" }} />
    </Stack.Navigator>
  );
};

const BottomTabsNavigator = () => {
  const theme = useTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "UsersTab") iconName = "account-group";
          else if (route.name === "AddUserTab") iconName = "account-plus";

          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.outline,
        headerShown: false,
      })}
    >
      <Tab.Screen name="UsersTab" component={UsersStack} options={{ title: "Users" }} />
      <Tab.Screen name="AddUserTab" component={AddUserStack} options={{ title: "Add User" }} />
    </Tab.Navigator>
  );
};

export default BottomTabsNavigator;
