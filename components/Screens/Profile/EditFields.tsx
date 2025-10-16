import React from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Platform,
} from "react-native";
import Colors from "@/app/constants/Colors";

type EditableFieldType = "firstName" | "lastName" | "email" | "mobilePhone";

interface EditableFieldProps {
  field: EditableFieldType;
  value?: string;
  isEditing: boolean;
  onToggleEdit: (field: EditableFieldType) => void;
  onChangeText: (field: EditableFieldType, value: string) => void;
}

const EditableField: React.FC<EditableFieldProps> = ({
  field,
  value,
  isEditing,
  onToggleEdit,
  onChangeText,
}) => {
  const labelText = isEditing
    ? field === "firstName"
      ? "Edit first name"
      : field === "lastName"
        ? "Edit last name"
        : field === "email"
          ? "Edit email"
          : "Edit phone"
    : field === "firstName"
      ? "First name"
      : field === "lastName"
        ? "Last Name"
        : field === "email"
          ? "Email"
          : "Phone";

  const descriptionText = isEditing
    ? field === "firstName"
      ? "This will be the visible first name on the profile."
      : field === "lastName"
        ? "This will be the visible last name on the profile."
        : field === "email"
          ? "This will be the visible email on the profile."
          : "This will be the visible phone on the profile."
    : "";

  return (
    <View style={styles.itemContainer}>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{labelText}</Text>
        {isEditing && (
          <Text style={styles.editDescription}>{descriptionText}</Text>
        )}
        {isEditing ? (
          <TextInput
            value={value}
            onChangeText={(text) => onChangeText(field, text)}
            style={styles.androidInput}
            placeholder={value}
            selectionColor={Colors.black + "8A"}
            autoFocus
          />
        ) : (
          <Text style={styles.itemValue}>{value === "" ? "--/--" : value}</Text>
        )}
      </View>
      <Pressable
        onPress={() => onToggleEdit(field)}
        style={styles.editButtonContainer}
      >
        <Text style={styles.editButton}>{isEditing ? "Close" : "Edit"}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: "row",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingVertical: 22,
    borderBottomColor: Colors.gray,
    borderBottomWidth: 1,
  },
  label: {
    fontFamily: "bold",
    fontSize: 14,
    color: Colors.black,
  },
  editDescription: {
    marginTop: 8,
    color: Colors.black + "8A",
    fontSize: 12,
    fontFamily: "medium",
  },
  androidInput: {
    paddingVertical: Platform.OS === "android" ? 16 : 20,
    borderRadius: 20,
    color: Colors.black,
    width: "90%",
    marginTop: 12,
    paddingHorizontal: 18,
    backgroundColor: Colors.gray,
    fontFamily: "medium",
  },
  itemValue: {
    fontFamily: "medium",
    fontSize: 15,
    marginTop: 7,
    color: Colors.black + "8A",
  },
  editButtonContainer: {
    marginLeft: 4,
    width: "auto",
    backgroundColor: Colors.gray,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    flexDirection: "row",
  },
  editButton: {
    fontSize: 12,
    color: Colors.black,
    fontFamily: "semiBold",
  },
});

export default React.memo(EditableField);
