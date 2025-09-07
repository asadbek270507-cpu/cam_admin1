import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, KeyboardAvoidingView, TouchableOpacity, ActivityIndicator, Platform } from "react-native";
import TextField from "../../components/TextField";
import PrimaryButton from "../../components/PrimaryButton";
import useAuth from "../../features/auth/useAuth";

export default function SignInScreen() {
  const { signIn, authLoading, error, clearError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => clearError?.(), []);

  const onSubmit = async () => {
    try { await signIn(email.trim(), password); }
    catch {}
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.card}>
        <Text style={styles.h1}>Admin Sign in</Text>
        {error ? <Text style={styles.err}>{String(error?.message || error)}</Text> : null}
        <TextField label="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <View style={{ height: 12 }} />
        <TextField label="Password" secureTextEntry value={password} onChangeText={setPassword} />
        <PrimaryButton title="Sign in" onPress={onSubmit} loading={authLoading} fullWidth style={{ marginTop: 16 }} />
        {authLoading ? <ActivityIndicator style={{ marginTop: 10 }} /> : null}
        <TouchableOpacity onPress={() => { setEmail("admin@example.com"); setPassword("password123"); }}>
          <Text style={styles.hint}>Fill demo credentials</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff", alignItems: "center", justifyContent: "center", padding: 16 },
  card: { borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 16, padding: 16, width: "100%", maxWidth: 420 },
  h1: { fontSize: 22, fontWeight: "800", color: "#111827", marginBottom: 12 },
  hint: { color: "#6B7280", textAlign: "center", marginTop: 12 },
  err: { color: "#991B1B", marginBottom: 8 },
});
