import { View, Text, ViewToken } from "react-native";
import React from "react";
import {Pressable} from 'react-native';
import Colors from "@/app/constants/Colors";
import Animated, {
  useAnimatedStyle,
  withTiming,
  ZoomIn,
} from "react-native-reanimated";
import { TickCircle } from "iconsax-react-native";

const TimeSlotCard = ({
  selectedTime,
  selectTime,
  viewableItems,
  item,
}: {
  selectedTime: any;
  selectTime: () => void;
  viewableItems: Animated.SharedValue<ViewToken[]>;
  item: any;
}) => {
  const rStyle = useAnimatedStyle(() => {
    const isVisible = Boolean(
      viewableItems.value
        .filter((item) => item.isViewable)
        .find((viewableItem) => viewableItem.item === item)
    );
    return {
      opacity: withTiming(isVisible ? 1 : 0),
      transform: [
        {
          scale: withTiming(isVisible ? 1 : 0.6),
        },
      ],
    };
  }, []);

  return (
    <Animated.View style={[rStyle, { flex: 1 }]}>
      <Pressable
        style={{
          flex: 1,
          backgroundColor: Colors.gray,
          borderWidth: 1,
          borderColor: Colors.gray,
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 28,
          flexDirection: "row",
          paddingVertical: 23,
        }}
        onPress={selectTime}
      >
        {selectedTime === item && (
          <Animated.View
            style={{ marginRight: 8 }}
            key={"selected"}
            entering={ZoomIn.springify().duration(200)}
          >
            <TickCircle variant="Bold" size={26} color={Colors.black} />
          </Animated.View>
        )}

        <Text
          style={{
            color: Colors.black,
            fontFamily: "medium",
            fontSize: 20,
          }}
        >
          {item}
          <Text
            style={{
              fontSize: 14,
              color: Colors.black + "9A",
              fontFamily: "semiBold",
            }}
          ></Text>
        </Text>
      </Pressable>
    </Animated.View>
  );
};

export default React.memo(TimeSlotCard);
