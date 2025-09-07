import React from "react";
import { View, Text, TextInput, StyleSheet, Platform } from "react-native";

export default function TextField({ label, helperText, error, style, ...props }) {
  return (
    <View style={[styles.wrap, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput style={[styles.input, error && styles.inputErr]} {...props} />
      {helperText ? <Text style={styles.help}>{helperText}</Text> : null}
      {error ? <Text style={styles.err}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: "100%" },
  label: { fontWeight: "700", marginBottom: 6, color: "#111827" },
  input: { borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 12, paddingHorizontal: 12, paddingVertical: Platform.OS === "ios" ? 12 : 10 },
  inputErr: { borderColor: "#FCA5A5" },
  help: { color: "#6B7280", fontSize: 12, marginTop: 6 },
  err: { color: "#991B1B", fontSize: 12, marginTop: 6 },
});
