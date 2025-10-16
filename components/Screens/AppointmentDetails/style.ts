// components/Appointment/styles.ts
import { StyleSheet } from "react-native";
import Colors from "@/app/constants/Colors";

const styles = StyleSheet.create({
  smallCardContainer: {
    borderRadius: 30,
    backgroundColor: Colors.gray,
    padding: 16,
  },
  iconContainer: {
    marginBottom: 22,
    width: 52,
    height: 52,
    backgroundColor: Colors.white,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 28,
  },
  itemSubLabel: {
    fontFamily: "semiBold",
    fontSize: 12,
    color: Colors.black + "8A",
  },
  itemValue: {
    marginTop: 2,
    fontFamily: "medium",
    color: Colors.black,
    fontSize: 15,
  },
  countdownLabel: {
    fontSize: 12,
    fontFamily: "semiBold",
    color: Colors.black + "8A",
  },
  countdownSeparator: {
    fontFamily: "medium",
    fontSize: 16,
    color: Colors.black + "8A",
  },
  countdownValue: {
    fontSize: 18,
    fontFamily: "medium",
    color: Colors.black,
  },
});

export default styles;