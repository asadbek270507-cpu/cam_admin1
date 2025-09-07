import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import DashboardScreen from "../screens/DashboardScreen.jsx";
import TeachersScreen from "../screens/TeachersScreen.jsx";
import StudentsScreen from "../screens/StudentsScreen.jsx";

const Tab = createBottomTabNavigator();

export default function AdminTabs() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ color, size }) => {
        const m = { Dashboard: "speedometer-outline", Teachers: "people-outline", Students: "school-outline" };
        return <Ionicons name={m[route.name]} size={size} color={color} />;
      },
    })}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Teachers" component={TeachersScreen} />
      <Tab.Screen name="Students" component={StudentsScreen} />
    </Tab.Navigator>
  );
}
