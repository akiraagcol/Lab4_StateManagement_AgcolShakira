import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  header: {
    fontSize: 30,
    fontWeight: "600",
    color: "#800F2F",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 30,
    width: "90%",
    alignItems: "center",
    elevation: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FB6F92",
    marginBottom: 8,
    textTransform: "lowercase",
  },
  desc: {
    fontSize: 16,
    color: "#800F2F",
    textAlign: "center",
    textTransform: "lowercase",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 25,
  },
  btn: {
    backgroundColor: "#FFB3C6",
    padding: 12,
    borderRadius: 25,
    width: "28%",
    alignItems: "center",
  },
  activeBtn: {
    backgroundColor: "#FB6F92",
  },
  btnText: {
    color: "white",
    fontWeight: "500",
    fontSize: 15,
    textTransform: "lowercase",
  },
  playBtn: {
    marginTop: 30,
    padding: 14,
    borderRadius: 35,
    width: "70%",
    alignItems: "center",
  },
  playText: {
    color: "white",
    fontWeight: "600",
    fontSize: 17,
    textTransform: "lowercase",
  },
  footer: {
    marginTop: 20,
    fontStyle: "italic",
    color: "#800F2F",
    textAlign: "center",
    textTransform: "lowercase",
  },
});
