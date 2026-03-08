import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  container: { flex: 1, position: "relative" },
  halfBlue: { flex: 1, backgroundColor: "#1976d2" },
  halfWhite: { flex: 1, backgroundColor: "#fff" },
  welcomeContainer: { position: "absolute", top: "15%", left: 20, right: 20, alignItems: "center" },
  loginCard: { position: "absolute", top: "35%", left: "10%", right: "10%", backgroundColor: "#fff", borderWidth: 1, borderColor: "#a7a7a7", borderRadius: 16, paddingHorizontal: 20, paddingTop: 50, paddingBottom: 50},
  title: { fontSize: 26, fontWeight: "bold", color: "#fff", textAlign: "center", marginBottom: 8 },
  subtitle: { fontSize: 16, color: "#e0e0e0", textAlign: "center" },
  inputContainer: { width: "100%", marginBottom: 15 },
  inputLabel: { fontSize: 14, fontWeight: "bold", color: "#555", marginBottom: 5 },
  input: { width: "100%", borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, backgroundColor: "#f9f9f9" },
  inputError: { borderColor: "red", borderWidth: 2 },
  errorContainer: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  errorText: { color: "red", marginLeft: 4, fontSize: 12 },
  eyeIcon: { position: "absolute", right: 12, top: 12 },
  button: { backgroundColor: "#1976d2", padding: 15, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
})