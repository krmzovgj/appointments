import React from "react";
import { Text, View } from "react-native";
import { EmojiNormal, Add } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
import CircleButton from "@/components/Buttons/CircleButton";

interface EmptyStateProps {
  onCreateCategory: () => void;
}

export const EmptyState = React.memo(
  ({ onCreateCategory }: EmptyStateProps) => (
    <View
      style={{ height: "100%", justifyContent: "center", alignItems: "center" }}
    >
      <EmojiNormal variant="Bulk" size={72} color={Colors.black} />
      <Text
        style={{
          fontFamily: "medium",
          marginTop: 10,
          color: Colors.black,
          textAlign: "center",
        }}
      >
        You currently have no {"\n"}created categories. Let's create some
      </Text>
      <View style={{ marginTop: 20 }}>
        <CircleButton onPress={onCreateCategory} color={Colors.black}>
          <Add variant="Linear" size={24} color={Colors.white} />
        </CircleButton>
      </View>
    </View>
  )
);
