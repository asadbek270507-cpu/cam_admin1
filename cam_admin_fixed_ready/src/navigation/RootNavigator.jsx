import React from "react";
import useAuth from "../features/auth/useAuth";
import AuthStack from "./AuthStack.jsx";
import AdminTabs from "./AdminTabs.jsx";
import { View, ActivityIndicator } from "react-native";

export default function RootNavigator() {
  const { user, initializing } = useAuth();
  if (initializing) {
    return <View style={{ flex:1, alignItems:"center", justifyContent:"center" }}><ActivityIndicator /></View>;
  }
  return user ? <AdminTabs /> : <AuthStack />;
}
