import { View, Text, ActivityIndicator, Pressable } from "react-native";
import React from "react";
import Colors from "@/app/constants/Colors";

interface PrimaryButtonProps {
  loading?: boolean;
  color?: string;
  label: string;
  disabled?: boolean;
  icon: React.ReactNode;
  onPress: () => void;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  disabled,
  loading,
  label,
  icon,
  onPress,
  color,
}) => {
  return (
    <Pressable style={{opacity: disabled ? 0.3 : 1}} disabled={disabled} onPress={onPress}>
      <View
        style={{
          borderRadius: 50,
          marginTop: 6,
          backgroundColor: color !== undefined ? color : Colors.black,
          display: "flex",
          flexDirection: "row",
          paddingVertical: 23,
          width: "100%",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {loading ? (
          <ActivityIndicator
            style={{ marginLeft: 8 }}
            size={"small"}
            color={Colors.white}
          />
        ) : (
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            {icon}
            <Text
              style={{
                fontFamily: "medium",
                marginLeft: 8,
                fontSize: 15,
                color: color ? Colors.black : Colors.white,
              }}
            >
              {label}
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
};

export default React.memo(PrimaryButton);
