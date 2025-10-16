import React from "react";
import { ActivityIndicator, View } from "react-native";
import Colors from "@/app/constants/Colors";

export const LoadingIndicator: React.FC = React.memo(() => (
  <View
    style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <ActivityIndicator size={"small"} color={Colors.black} />
  </View>
));
