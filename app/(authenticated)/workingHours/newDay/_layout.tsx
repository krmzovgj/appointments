import { Stack } from "expo-router";

const Layout = () => {
  return (
    <Stack>
      <Stack.Screen
        options={{ gestureEnabled: false }}
        name="index"
      />
    </Stack>
  );
};

export default Layout;
