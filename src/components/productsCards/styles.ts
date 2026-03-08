import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  card: {
    flex: 1,
    margin: 5,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#696969",
  },
  divider: {
    height: 1,
    width: "100%",
    backgroundColor: "#acacac",
    marginVertical: 8,
  },
  image: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    marginBottom: 8,
  },
  cardContent: {
    alignItems: "flex-start",
    width: "100%",
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
  brand: {
    fontSize: 12,
    color: "#555",
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: "#000",
    fontWeight: "bold",
    marginBottom: 2,
  },
  rating: {
    fontSize: 12,
    color: "#888",
  },
  description: {
    fontSize: 12,
    color: "#555",
    marginBottom: 4,
  }
});