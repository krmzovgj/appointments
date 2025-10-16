import { router } from "expo-router";
import { Platform, View } from "react-native";
import { Pressable } from "react-native";
export function HapticTab(props: any) {
  const handlePress = () => {
    router.push(props.href);
  };

  return (
    <Pressable {...props} onPress={handlePress}>
      <View
        style={[
          {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            marginTop: Platform.OS === "android" ? 0 : 6,
          },
        ]}
      >
        {props.children}
      </View>
    </Pressable>
  );
}
