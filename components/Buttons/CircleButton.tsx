import { View, StyleSheet } from "react-native";
import React from "react";
import { Pressable } from "react-native";
import Colors from "@/app/constants/Colors";

const CircleButton = ({
  smallButton,
  children,
  onPress,
  border,
  color,
}: {
  smallButton?: boolean;
  onPress?: () => void;
  children: any;
  border?: boolean;
  color?: string;
}) => {
  return (
    <Pressable onPress={onPress}>
      <View
        style={[
          styles.container,
          {
            backgroundColor: color ? color : Colors.gray,
            width: 54,
            height: 54,
          },
        ]}
      >
        {children}
      </View>
    </Pressable>
  );
};

export default React.memo(CircleButton);

const styles = StyleSheet.create({
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: 54,
    height: 54,
    borderRadius: 50,
  },
});
