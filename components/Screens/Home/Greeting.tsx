import Colors from "@/app/constants/Colors";
import { Flash } from "iconsax-react-native";
import moment from "moment";
import { StyleSheet, Text, View } from "react-native";
import { Person } from "../../../app/data/models";
import React from "react";

const Greeting = ({ person }: { person: Person | null }) => {
  const greetingMessage = () => {
    const now = moment();
    const hour = now.hour();

    if (hour >= 6 && hour < 12) {
      return "Good morning,";
    } else if (hour >= 12 && hour < 20) {
      return "Good afternoon,";
    } else {
      return "Good evening,";
    }
  };

  return (
    <View style={styles.greetingContainer}>
      <Text style={styles.greetingText}>{greetingMessage()}</Text>
      <View style={styles.nameContainer}>
        <Text style={styles.nameText}>{person?.firstName}</Text>
        <Flash variant="Bold" size={36} color={Colors.primary} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  greetingContainer: { marginTop: 20, paddingHorizontal: 16, marginBottom: 14 },
  greetingText: { fontFamily: "medium", color: Colors.black, fontSize: 36 },
  nameContainer: { flexDirection: "row", alignItems: "center", columnGap: 10 },
  nameText: { fontSize: 36, fontFamily: "medium", color: Colors.black },
});

export default React.memo(Greeting);
