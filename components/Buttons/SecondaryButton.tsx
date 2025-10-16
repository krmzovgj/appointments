import { View, Text, Pressable } from "react-native";
import React from "react";
import Colors from "@/app/constants/Colors";

interface SecondaryButtonProps {
  label: string;
  icon: React.ReactNode;
  color?: string,
  onPress: () => void;
}

const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  label,
  icon,
  color,
  onPress,
}) => {
  return (
    <Pressable onPress={onPress}>
      <View
        style={{
          borderRadius: 50,
          marginTop: 6,
          backgroundColor:
            color !== undefined ? color : Colors.gray,
          display: "flex",
          flexDirection: "row",
          paddingVertical: 23,
          width: "100%",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {icon}
        <Text
          style={{
            fontFamily: "medium",
            marginLeft: 8,
            fontSize: 15,
            color: Colors.black,
          }}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
};

export default React.memo(SecondaryButton);
