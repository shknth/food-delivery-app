import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { TailwindProvider } from "tailwindcss-react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./screens/HomeScreen";
import ProgressBar from "./components/progress/ProgressBar";
import { useState } from "react";

// const [reviewScore, setReviewScore] = useState(10);

const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <TailwindProvider>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} />
          {/* <Stack.Screen name="Home" component={ProgressBar} /> */}
        </Stack.Navigator>
      </TailwindProvider>
    </NavigationContainer>
  );
}
// export default function App() {
//   return </>;
// }
