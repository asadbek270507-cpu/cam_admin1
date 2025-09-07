import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Chip({ label, tone="info", outline=false, size="md" }) {
  const toneStyle = tones[tone] || tones.info;
  const s = [styles.base, outline ? toneStyle.outline : toneStyle.solid, size==="sm" && styles.sm];
  return <View style={s}><Text style={[styles.txt, outline ? toneStyle.text : styles.white]}>{label}</Text></View>;
}

const styles = StyleSheet.create({
  base: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, borderWidth: 1, alignSelf: "flex-start" },
  sm: { paddingHorizontal: 8, paddingVertical: 4 },
  txt: { fontWeight: "700", fontSize: 12 },
  white: { color: "#fff" },
});

const tones = {
  info:     { solid: { backgroundColor: "#111827", borderColor: "#111827" }, outline: { borderColor: "#111827" }, text: { color: "#111827", fontWeight: "700" } },
  success:  { solid: { backgroundColor: "#065F46", borderColor: "#065F46" }, outline: { borderColor: "#065F46" }, text: { color: "#065F46", fontWeight: "700" } },
  disabled: { solid: { backgroundColor: "#9CA3AF", borderColor: "#9CA3AF" }, outline: { borderColor: "#9CA3AF" }, text: { color: "#9CA3AF", fontWeight: "700" } },
};
