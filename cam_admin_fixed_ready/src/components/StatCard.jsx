import React from "react";
import { View, Text, StyleSheet, Platform } from "react-native";

export default function StatCard({ label, value }) {
  return (
    <View style={[styles.card, shadow]}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 16, padding: 16, alignItems: "center" },
  value: { fontSize: 28, fontWeight: "800", color: "#111827" },
  label: { marginTop: 6, color: "#6B7280" },
});

const shadow = Platform.select({ ios: { shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } }, android: { elevation: 2 } });
