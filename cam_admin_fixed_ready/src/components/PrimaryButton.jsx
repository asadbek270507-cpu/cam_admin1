import React from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native";

export default function PrimaryButton({ title, onPress, disabled, loading, style, fullWidth }) {
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled || loading} style={[styles.btn, fullWidth && {alignSelf: 'stretch'}, style]}>
      {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.txt}>{title}</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: "#111827", borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, alignItems: "center" },
  txt: { color: "#fff", fontWeight: "700" },
});
