import Colors from "@/app/constants/Colors";
import { router, Stack } from "expo-router";
import { ArrowLeft } from "iconsax-react-native";
import { TouchableOpacity } from "react-native";

const Layout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: Colors.white,
        },
        headerTitleStyle: {
          color: Colors.black,
          fontFamily: "medium",
        },
      }}
    >
      <Stack.Screen name="select-employee" />
      <Stack.Screen
        options={{
          title: "Service",
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <ArrowLeft variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
        name="select-service"
      />
      <Stack.Screen
        options={{
          title: "Date",
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <ArrowLeft variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
        name="select-date"
      />
      <Stack.Screen
        options={{
          title: "Time",
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <ArrowLeft variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
        name="select-time"
      />
      <Stack.Screen
        options={{
          title: "Service",
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <ArrowLeft variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
        name="confirm-schedule"
      />
    </Stack>
  );
};

export default Layout;
