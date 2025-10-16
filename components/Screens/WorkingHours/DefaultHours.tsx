import React from "react";
import { View, Text, TextInput, StyleSheet, Platform } from "react-native";
import Colors from "@/app/constants/Colors";
import { Clock } from "iconsax-react-native";
import SectionHeader from "@/components/UI/SectionHeader";

interface DefaultHoursSectionProps {
  startTime: string;
  endTime: string;
  setstartTime: (val: string) => void;
  setendTime: (val: string) => void;
  formatTimeInput: (value: string, setTime: (val: string) => void) => void;
}

export const DefaultHoursSection: React.FC<DefaultHoursSectionProps> =
  React.memo(
    ({ startTime, endTime, setstartTime, setendTime, formatTimeInput }) => (
      <View>
        <View style={{ marginBottom: 12 }}>
          <SectionHeader
            icon={<Clock variant="Bold" size={16} color={Colors.black} />}
            label="Default Hours"
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            selectionColor={Colors.black + "8A"}
            value={startTime}
            style={[styles.textInput, { flex: 1 }]}
            onChangeText={(text) => formatTimeInput(text, setstartTime)}
            placeholder="Opening Hour HH:MM"
            placeholderTextColor={Colors.black + "9A"}
            keyboardType="numeric"
          />
          <Text style={styles.inputLabel}>START</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            selectionColor={Colors.black + "8A"}
            value={endTime}
            style={[styles.textInput, { flex: 1 }]}
            onChangeText={(text) => formatTimeInput(text, setendTime)}
            placeholder="Closing Hour HH:MM"
            placeholderTextColor={Colors.black + "9A"}
            keyboardType="numeric"
          />
          <Text style={styles.inputLabel}>END</Text>
        </View>
      </View>
    )
  );

const styles = StyleSheet.create({
  sectionTitleContainer: {
    width: "auto",
    alignSelf: "flex-start",
    backgroundColor: Colors.gray,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 14,
    color: Colors.black,
    marginLeft: 6,
    fontFamily: "medium",
  },
  inputContainer: {
    flexDirection: "row",
    flex: 1,
    alignItems: "center",
  },
  textInput: {
    backgroundColor: Colors.gray,
    color: Colors.black,
    fontFamily: "medium",
    paddingVertical: Platform.OS === "android" ? 18 : 22,
    borderRadius: 24,
    marginTop: 4,
    paddingHorizontal: 18,
  },
  inputLabel: {
    position: "absolute",
    right: 20,
    fontSize: 12,
    fontFamily: "medium",
    color: Colors.black + "9A",
  },
});
