import { Stack } from "expo-router";
import React from "react";

const Layout = () => {
  return (
    <Stack
      screenOptions={{
        animation: "simple_push",
        animationDuration: 400,
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(schedule)" />
      <Stack.Screen name="(shared)" />

      <Stack.Screen name="appointment" />
      <Stack.Screen name="shop" />
      <Stack.Screen name="employees" />
      <Stack.Screen name="menu" />
      <Stack.Screen name="absence" />
      <Stack.Screen name="workingHours" />
      <Stack.Screen name="tenant" />
    </Stack>
  );
};

export default Layout;
