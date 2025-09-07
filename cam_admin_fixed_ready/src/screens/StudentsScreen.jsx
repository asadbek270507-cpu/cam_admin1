import React, { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, RefreshControl, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import TextField from "../components/TextField";
import PrimaryButton from "../components/PrimaryButton";
import Chip from "../components/Chip";
import { useStudents, createStudent } from "../features/students/api";

export default function StudentsScreen() {
  const { data: students, loading, error, refresh } = useStudents();
  const [submitting, setSubmitting] = useState(false);
  const [banner, setBanner] = useState(null);
  const [form, setForm] = useState({ fullName: "", email: "", password: "", teacherId: "" });
  const [touched, setTouched] = useState({});

  const nameError  = useMemo(() => (!touched.fullName ? null : form.fullName.trim() ? null : "Full name is required"), [form.fullName, touched.fullName]);
  const emailError = useMemo(() => (!touched.email ? null : form.email.trim() ? (/^\S+@\S+\.\S+$/.test(form.email.trim()) ? null : "Enter a valid email") : "Email is required"), [form.email, touched.email]);
  const pwdError   = useMemo(() => (!touched.password ? null : form.password ? (form.password.length < 6 ? "At least 6 characters" : null) : "Password is required"), [form.password, touched.password]);

  const canSubmit = useMemo(() => form.fullName.trim() && form.email.trim() && form.password && !nameError && !emailError && !pwdError && !submitting, [form, nameError, emailError, pwdError, submitting]);
  const onChange = (k) => (v) => setForm((f) => ({ ...f, [k]: v })); const markTouched = (k) => setTouched((t) => ({ ...t, [k]: true }));

  const handleCreate = async () => {
    setTouched({ fullName: true, email: true, password: true });
    if (!canSubmit) return;
    setSubmitting(true); setBanner(null);
    try {
      await createStudent({ fullName: form.fullName.trim(), email: form.email.trim(), password: form.password, teacherId: form.teacherId?.trim() || undefined });
      setBanner({ type: "success", text: "Student created successfully." });
      setForm({ fullName: "", email: "", password: "", teacherId: "" });
      refresh();
    } catch (e) {
      setBanner({ type: "error", text: normalizeError(e) });
    } finally {
      setSubmitting(false);
    }
  };

  const ListHeader = (
    <View style={styles.section}>
      <Text style={styles.h1}>Students</Text>
      <Text style={styles.hint}>Create student accounts and view all registered students.</Text>

      {error ? (<View style={[styles.banner, styles.bannerError]}><Ionicons name="alert-circle-outline" size={18} color="#991B1B" /><Text style={[styles.bannerText, styles.bannerTextError]}>{normalizeError(error)}</Text></View>) : null}
      {banner ? (<View style={[styles.banner, banner.type === "error" ? styles.bannerError : styles.bannerSuccess]}>
        <Ionicons name={banner.type === "error" ? "alert-circle-outline" : "checkmark-circle-outline"} size={18} color={banner.type === "error" ? "#991B1B" : "#065F46"} />
        <Text style={[styles.bannerText, banner.type === "error" ? styles.bannerTextError : styles.bannerTextSuccess]}>{banner.text}</Text>
      </View>) : null}

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Create Student</Text>
          <TextField label="Full name" placeholder="Jane Smith" value={form.fullName} onChangeText={onChange("fullName")} onBlur={() => markTouched("fullName")} error={nameError} />
          <View style={{ height: 12 }} />
          <TextField label="Email" placeholder="jane@student.com" value={form.email} onChangeText={onChange("email")} onBlur={() => markTouched("email")} keyboardType="email-address" autoCapitalize="none" error={emailError} />
          <View style={{ height: 12 }} />
          <TextField label="Password" placeholder="••••••••" value={form.password} onChangeText={onChange("password")} onBlur={() => markTouched("password")} secureTextEntry error={pwdError} />
          <View style={{ height: 12 }} />
          <TextField label="Teacher ID (optional)" placeholder="UID of assigned teacher" value={form.teacherId} onChangeText={onChange("teacherId")} helperText="Leave empty if not assigning to a specific teacher." />
          <PrimaryButton title="Create Student" onPress={handleCreate} loading={submitting} style={{ marginTop: 16 }} fullWidth />
        </View>
      </KeyboardAvoidingView>

      <Text style={[styles.h2, { marginTop: 12 }]}>All Students</Text>
      <Text style={styles.hintSmall}>Actions (reset/disable/delete) can be added later if needed.</Text>
    </View>
  );

  const ListEmpty = () => loading ? (
    <View style={styles.empty}><ActivityIndicator /><Text style={styles.emptyText}>Loading…</Text></View>
  ) : (
    <View style={styles.empty}><Ionicons name="school-outline" size={22} color="#6B7280" /><Text style={styles.emptyText}>No students yet.</Text></View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <StudentRow item={item} />}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        refreshControl={<RefreshControl refreshing={false} onRefresh={refresh} />}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

function StudentRow({ item }) {
  const initials = getInitials(item.name || item.fullName || item.email);
  return (
    <View style={[styles.rowCard, shadowStyle]}>
      <View style={styles.rowLeft}><View style={[styles.avatar, styles.avatarFallback]}><Text style={styles.avatarText}>{initials}</Text></View></View>
      <View style={styles.rowCenter}>
        <Text style={styles.name} numberOfLines={1}>{item.name || item.fullName || "Unknown"}</Text>
        {item.email ? <Text style={styles.email} numberOfLines={1}>{item.email}</Text> : null}
        {item.uid ? <Text style={styles.uid} numberOfLines={1}>UID: <Text style={styles.uidMono}>{shortUid(item.uid)}</Text></Text> : null}
        <View style={{ marginTop: 6, flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Chip label={item.active === false ? "Disabled" : "Active"} tone={item.active === false ? "disabled" : "success"} size="sm" />
          {item.teacherId ? <Chip label={`Teacher: ${shortUid(item.teacherId)}`} tone="info" size="sm" outline /> : null}
        </View>
      </View>
      <View style={styles.rowRight}><Ionicons name="ellipsis-horizontal" size={18} color="#9CA3AF" /></View>
    </View>
  );
}

function getInitials(name=""){ const p=name.trim().split(/\s+/); const a=p[0]?.[0]||""; const b=p[1]?.[0]||""; const v=(a+b).toUpperCase(); return v||"S"; }
function shortUid(id=""){ return id.length<=12?id:`${id.slice(0,6)}…${id.slice(-4)}`; }
function normalizeError(e){ return e?.message?.replace(/^Firebase:\s*/i, "").trim() || "Action failed."; }

const styles = StyleSheet.create({
  screen:{ flex:1, backgroundColor:"#FFFFFF" },
  section:{ marginBottom:8 },
  h1:{ fontSize:22, fontWeight:"800", color:"#111827" },
  h2:{ fontSize:16, fontWeight:"800", color:"#111827" },
  hint:{ fontSize:12, color:"#6B7280", marginTop:6 },
  hintSmall:{ fontSize:11, color:"#9CA3AF", marginTop:4 },
  card:{ marginTop:12, backgroundColor:"#FFFFFF", borderColor:"#E5E7EB", borderWidth:1, borderRadius:14, padding:14 },
  cardTitle:{ fontSize:16, fontWeight:"800", color:"#111827", marginBottom:8 },
  rowCard:{ flexDirection:"row", alignItems:"center", backgroundColor:"#FFFFFF", borderColor:"#E5E7EB", borderWidth:1, borderRadius:14, paddingHorizontal:12, paddingVertical:10, marginTop:10 },
  rowLeft:{ marginRight:12 },
  avatar:{ width:44, height:44, borderRadius:999 },
  avatarFallback:{ backgroundColor:"#F3F4F6", borderWidth:1, borderColor:"#E5E7EB", alignItems:"center", justifyContent:"center" },
  avatarText:{ color:"#111827", fontWeight:"800" },
  rowCenter:{ flex:1, minWidth:0 },
  name:{ fontSize:16, fontWeight:"800", color:"#111827" },
  email:{ marginTop:2, fontSize:13, color:"#374151" },
  uid:{ marginTop:2, fontSize:12, color:"#6B7280" },
  uidMono:{ fontFamily: Platform.OS==="ios" ? "Menlo" : "monospace" },
  rowRight:{ marginLeft:8, alignItems:"flex-end" },
  empty:{ alignItems:"center", justifyContent:"center", paddingVertical:24 },
  emptyText:{ marginTop:6, color:"#6B7280" },
  banner:{ flexDirection:"row", alignItems:"center", gap:8, paddingVertical:8, paddingHorizontal:10, borderRadius:10, borderWidth:1, marginTop:10 },
  bannerError:{ backgroundColor:"#FEE2E2", borderColor:"#FCA5A5" },
  bannerSuccess:{ backgroundColor:"#ECFDF5", borderColor:"#A7F3D0" },
  bannerText:{ fontSize:13, flexShrink:1 },
  bannerTextError:{ color:"#991B1B" },
  bannerTextSuccess:{ color:"#065F46" },
});
const shadowStyle = Platform.select({ ios:{ shadowColor:"#000", shadowOpacity:0.06, shadowRadius:10, shadowOffset:{ width:0, height:4 } }, android:{ elevation:2 } });
