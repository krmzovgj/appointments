import Colors from "@/app/constants/Colors";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { Box, NotificationBing, Setting, Star } from "iconsax-react-native";
import React from "react";
import { Pressable, Text, View } from "react-native";

interface FilterButtonsProps {
  filterType: string;
  onToggleFilter: (type: string) => void;
}

const FilterButtons: React.FC<FilterButtonsProps> = ({
  filterType,
  onToggleFilter,
}) => {
  return (
    <View
      style={{
        paddingVertical: 10,
        paddingHorizontal: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          columnGap: 8,
          alignItems: "center",
        }}
      >
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            onToggleFilter("all");
          }}
          style={{
            padding: 14,
            paddingVertical: 12,
            backgroundColor: filterType === "all" ? Colors.gray : Colors.white,
            borderRadius: 50,
            flexDirection: "row",
            alignItems: "center",
            columnGap: 5,
            borderWidth: 1,
            borderColor: Colors.gray,
          }}
        >
          <Text
            style={{
              fontFamily: "medium",
              color: Colors.black,
            }}
          >
            All
          </Text>
          <Box variant="TwoTone" size={14} color={Colors.black} />
        </Pressable>
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            onToggleFilter("new");
          }}
          style={{
            padding: 14,
            paddingVertical: 12,
            backgroundColor: filterType === "new" ? Colors.gray : Colors.white,
            borderRadius: 50,
            flexDirection: "row",
            alignItems: "center",
            columnGap: 5,
            borderWidth: 1,
            borderColor: Colors.gray,
          }}
        >
          <Text
            style={{
              fontFamily: "medium",
              color: Colors.black,
            }}
          >
            Unread
          </Text>
          <Star variant="TwoTone" size={14} color={Colors.black} />
        </Pressable>
      </View>

      <Pressable
        onPress={() => router.push("/notification-settings")}
        style={{
          padding: 14,
          paddingVertical: 12,
          backgroundColor:  Colors.gray,
          borderRadius: 50,
          flexDirection: "row",
          alignItems: "center",
          columnGap: 5,
          borderWidth: 1,
          borderColor: Colors.gray,
        }}
      >
        <Text
          style={{
            fontFamily: "medium",
            color: Colors.black,
          }}
        >
          Settings
        </Text>
      </Pressable>
    </View>
  );
};

export default React.memo(FilterButtons);
