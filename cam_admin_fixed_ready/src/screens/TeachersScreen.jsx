import React from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { useTeachers } from "../features/teachers/api";

export default function TeachersScreen() {
  const { data: teachers, loading, error } = useTeachers();
  return (
    <View style={styles.screen}>
      <Text style={styles.h1}>Teachers</Text>
      {error ? <Text style={styles.err}>{String(error?.message || error)}</Text> : null}
      {loading ? <ActivityIndicator /> : (
        <FlatList data={teachers} keyExtractor={(i)=>i.id} renderItem={({item}) => <Text style={styles.row}>{item.fullName || item.name || item.email || item.id}</Text>} />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex:1, padding: 16, backgroundColor: "#fff" },
  h1: { fontSize: 22, fontWeight: "800", color: "#111827", marginBottom: 12 },
  row: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#E5E7EB" },
  err: { color: "#991B1B", marginBottom: 10 },
});
