import React from "react";
import { Stack } from "expo-router";

const Layout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="categories"
        options={{
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="services"
        options={{
          headerShown: true,
        }}
      />
      <Stack.Screen
        options={{
          contentStyle: {
            borderRadius: 28,
            overflow: "hidden", // Ensures proper clipping of corners
            backgroundColor: "white",
          },

          presentation: "modal",
        }}
        name="newService"
      />
      <Stack.Screen
        options={{
          contentStyle: {
            borderRadius: 28,
            overflow: "hidden", // Ensures proper clipping of corners
            backgroundColor: "white",
          },

          presentation: "modal",
        }}
        name="newCategory"
      />
    </Stack>
  );
};

export default Layout;
