import { View, Text, StyleSheet, Platform, TextInput } from "react-native";
import React from "react";
import { KeyboardTypeOptions } from "react-native";
import Colors from "@/app/constants/Colors";

interface InputProps {
  autofocus?: boolean;
  placeholder: string;
  value: any;
  placeholderColor: string;
  multiline?: boolean;
  InputKeyboardType: KeyboardTypeOptions;
  onChange: (text: any) => void;
}

const TextInputComponent: React.FC<InputProps> = ({
  autofocus,
  placeholder,
  value,
  placeholderColor,
  InputKeyboardType,
  multiline,
  onChange,
}) => {
  return (
    <View
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <TextInput
        autoFocus={autofocus}
        multiline={multiline ?? false}
        cursorColor={Colors.black}
        selectionColor={Colors.black}
        keyboardType={InputKeyboardType}
        placeholder={placeholder}
        placeholderTextColor={placeholderColor}
        onChangeText={onChange}
        value={value}
        style={styles.inputStyle}
      />
    </View>
  );
};

export default TextInputComponent;

const styles = StyleSheet.create({
  inputStyle: {
    backgroundColor: Colors.gray,
    width: "100%",
    color: Colors.black,
    fontFamily: "medium",
    paddingVertical: Platform.OS === "android" ? 18 : 22,
    borderRadius: 24,
    marginTop: 8,
    paddingHorizontal: 18,
  },
});
