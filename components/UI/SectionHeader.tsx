import Colors from "@/app/constants/Colors";
import React, { ReactNode } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

const SectionHeader = ({
  icon,
  label,
  onPress,
}: {
  icon?: ReactNode;
  label?: string;
  onPress?: () => void
}) => {
  return (
    <Pressable onPress={onPress} style={[styles.sectionTitleContainer]}>
      {icon}

      {label && <Text style={styles.sectionTitle}>{label}</Text>}
    </Pressable>
  );
};

export default React.memo(SectionHeader);

const styles = StyleSheet.create({
  sectionTitleContainer: {
    alignSelf: "flex-start",
    width: "auto",
    backgroundColor: Colors.gray,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 50,
    display: "flex",
    alignItems: "center",
    flexDirection: "row",
  },
  sectionTitle: {
    fontSize: 14,
    color: Colors.black,
    marginLeft: 6,
    fontFamily: "medium",
  },
});
