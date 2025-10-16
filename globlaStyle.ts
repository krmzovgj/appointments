import { StyleSheet, Platform, StatusBar } from "react-native";
import Colors from "./app/constants/Colors";

export default StyleSheet.create({
  AndroidSafeArea: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  bottomSheetActionContainer: {
    paddingHorizontal: 16,  
    height: '100%',
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  bottomSheetIcon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.gray,
    height: 48,
    width: 48,
    borderRadius: 50,
  },
  bottomSheetItemText: {
    display: "flex",
    color: Colors.black,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flex: 1,
  },
  bottomSheetTitle: {
    color: Colors.black,
    paddingTop: 4,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.black + '0A',
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  disabledOpacity: {
    opacity: 0.5,
  },
  scheduleScreenTitle: {
    color: Colors.black,
    fontFamily: "medium",
    fontSize: 26,
    textAlign: "center",
  },
  scheduleScreenSubTitle: {
    marginTop: 6,
    fontSize: 14,
    textAlign: "center",
    color: Colors.black + "8A",
    fontFamily: "medium",
  },
});
