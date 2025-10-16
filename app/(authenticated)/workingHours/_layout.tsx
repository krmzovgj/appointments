import { Stack } from "expo-router";

const Layout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen options={{headerShown: true}} name="index" />
      <Stack.Screen
        options={{
          contentStyle: {
            borderRadius: 28,
            overflow: "hidden", // Ensures proper clipping of corners
            backgroundColor: "white",
          },

          presentation: "modal",
        }}
        name="newDay"
      />
    </Stack>
  );
};

export default Layout;
