import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, RefreshControl, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getCounts } from "../lib/firestore";
import StatCard from "../components/StatCard";

export default function DashboardScreen() {
  const [counts, setCounts] = useState({ teachers: 0, students: 0 });
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try { setCounts(await getCounts()); } catch {}
  };
  useEffect(() => { load(); }, []);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: 16 }} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} />}>
      <Text style={styles.h1}>Dashboard</Text>
      <View style={styles.row}>
        <StatCard label="Teachers" value={counts.teachers} />
        <StatCard label="Students" value={counts.students} />
      </View>
      <View style={{ marginTop: 16, flexDirection: "row", alignItems: "center", gap: 8 }}>
        <Ionicons name="information-circle-outline" size={18} color="#6B7280" />
        <Text style={{ color: "#6B7280" }}>Counts require readable Firestore collections.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  h1: { fontSize: 22, fontWeight: "800", color: "#111827", marginBottom: 12 },
  row: { flexDirection: "row", gap: 12 },
});
