import { Stack } from "expo-router";

const Layout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen options={{animation: "fade"}} name="name" />
      <Stack.Screen options={{animation: "fade"}} name="email" />
      <Stack.Screen options={{animation: "fade"}} name="mobilePhone" />
      <Stack.Screen options={{animation: "fade"}} name="password" />
    </Stack>
  );
};

export default Layout;
