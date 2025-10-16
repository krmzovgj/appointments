import { View, Text, Pressable, TouchableOpacity } from "react-native";
import React from "react";
import { router, Stack } from "expo-router";
import { AddCircle, ArrowLeft, NotificationBing } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
import { PersonRole } from "@/app/data/models";
import { useAuth } from "@/app/AuthContext";
import useShop from "@/app/hooks/useShop";
import { handleBack } from "@/utils";

const Layout = () => {
  const { person } = useAuth();

  const { newProduct } = useShop();

  return (
    <Stack>
      <Stack.Screen
        options={{
          title: "Products",
          headerStyle: {
            backgroundColor: Colors.white,
          },
          headerTitleStyle: {
            color: Colors.black,
            fontFamily: "medium",
          },
          headerLeft: () => (
            <TouchableOpacity onPress={handleBack}>
              <ArrowLeft variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                columnGap: 12,
              }}
            >
              {person?.role === PersonRole.MANAGER && (
                <Pressable onPress={newProduct}>
                  <AddCircle variant="Bold" size={27} color={Colors.black} />
                </Pressable>
              )}
            </View>
          ),
        }}
        name="index"
      />

      <Stack.Screen
        options={{
          headerShown: false,
          contentStyle: {
            borderRadius: 28,
            overflow: "hidden", // Ensures proper clipping of corners
            backgroundColor: "white",
          },
          presentation: "modal",
        }}
        name="newProduct"
      />
    </Stack>
  );
};

export default Layout;
