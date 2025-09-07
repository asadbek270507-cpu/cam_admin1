import React from "react";
import { Modal, View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Platform } from "react-native";

export default function ConfirmDialog({ visible, title, message, confirmText="Confirm", cancelText="Cancel", loading, onConfirm, onCancel }) {
  if (!visible) return null;
  return (
    <Modal transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={[styles.card, shadow]}>
          <Text style={styles.title}>{title}</Text>
          {message ? <Text style={styles.msg}>{message}</Text> : null}
          <View style={styles.row}>
            <TouchableOpacity style={[styles.btn, styles.cancel]} onPress={onCancel}><Text style={styles.cancelTxt}>{cancelText}</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.confirm]} onPress={onConfirm} disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.confirmTxt}>{confirmText}</Text>}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", alignItems: "center", justifyContent: "center", padding: 24 },
  card: { backgroundColor: "#fff", borderRadius: 16, borderWidth: 1, borderColor: "#E5E7EB", padding: 16, width: "100%" },
  title: { fontWeight: "800", fontSize: 18, color: "#111827" },
  msg: { color: "#374151", marginTop: 6 },
  row: { flexDirection: "row", justifyContent: "flex-end", marginTop: 16, gap: 12 },
  btn: { borderRadius: 12, paddingVertical: 10, paddingHorizontal: 14 },
  cancel: { backgroundColor: "#F3F4F6" },
  cancelTxt: { color: "#111827", fontWeight: "700" },
  confirm: { backgroundColor: "#DC2626" },
  confirmTxt: { color: "#fff", fontWeight: "700" },
});

const shadow = Platform.select({ ios: { shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } }, android: { elevation: 3 } });
