import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },


  header: {
    backgroundColor: "#1565C0",
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  webLayout: {
    flexDirection: "row",
    margin: 24,
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  webImageWrapper: {
    width: "45%",
    minHeight: 420,
    overflow: "hidden",
  },
  webImage: {
    width: "100%",
    height: "100%",
  },
  webBody: {
    flex: 1,
    padding: 28,
  },

  imageWrapper: {
    width: "100%",
    height: 350,        
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  body: {
    flex: 1,            
    backgroundColor: "#fff",
    padding: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 6,
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 12,
  },
  desc: {
    fontSize: 14,
    color: "#555",
    lineHeight: 22,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginBottom: 16,
  },
  likeBtn: {
    borderWidth: 1.5,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  liked: {
    backgroundColor: "#FFF0F0",
    borderColor: "#E53935",
  },
  likeText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
  },
  likeTextActive: {
    color: "#E53935",
  },
  counterWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    gap: 20,
  },
  counterBtn: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1565C0",
    paddingHorizontal: 12,
  },
  qty: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
    minWidth: 30,
    textAlign: "center",
  },
  backBtn: {
    flexDirection: "row",
    gap:6,
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#E3F2FD",
    marginTop: 4,
  },
  backText: {
    color: "#1565C0",
    fontWeight: "600",
    fontSize: 14,
  },
});

export default styles;