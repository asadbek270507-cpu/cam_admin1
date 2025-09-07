import "react-native-gesture-handler";
import "./lib/firebaseBoot"; // ensure early registration

import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import AuthProvider from "./features/auth/AuthProvider.jsx";
import RootNavigator from "./navigation/RootNavigator.jsx";

const LightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#ffffff",
    card: "#ffffff",
    text: "#111827",
    border: "#E5E7EB",
    primary: "#111827",
  },
};

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer theme={LightTheme}>
        <StatusBar style="dark" />
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
