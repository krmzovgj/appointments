import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import { PersonRole } from "@/app/data/models";
import { HapticTab } from "@/components/Buttons/HapticTab";
import { router, Tabs, usePathname } from "expo-router";
import { Direct, Home2, Information, Setting2 } from "iconsax-react-native";
import React, { useEffect } from "react";
import { Platform, View } from "react-native";

export default function TabLayout() {
  const { person } = useAuth();

  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") {
      router.setParams({});
    }
  }, [pathname]);

  return (
    <Tabs
      screenOptions={{
        lazy: true,
        headerShown: true,
        tabBarShowLabel: true,
        tabBarActiveTintColor: Colors.black,
        tabBarLabelStyle: {
          fontSize: 11,
          marginTop: 6,
          fontFamily: "medium",
        },
        tabBarStyle: {
          backgroundColor: Colors.white,
          height: Platform.OS === "android" ? 80 : 100,
          justifyContent: "center",
          alignItems: "center",
          borderColor: Colors.black + "1A",
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarButton: (props) => (
          <HapticTab
            activeOpacity={1}
            android_ripple={{
              color: "transparent",
            }}
            {...props}
          />
        ),
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          headerShown: false,
          title: "Home",
          tabBarIcon: ({ color, size, focused }) => (
            <Home2
              size={size}
              color={color}
              variant={focused ? "Bold" : "Linear"}
            />
          ),
        }}
        redirect={person?.role === PersonRole.ADMIN}
      />

      <Tabs.Screen
        name="appointments"
        options={{
          headerShown: false,
          title: "Appointments",
          tabBarIcon: ({ color, size, focused }) => (
            <Direct
              size={size}
              color={color}
              variant={focused ? "Bold" : "Linear"}
            />
          ),
        }}
        redirect={person?.role === PersonRole.ADMIN}
      />

      <Tabs.Screen
        name="settings"
        options={{
          headerShown: false,
          title: "Settings",
          headerTitleStyle: { fontFamily: "medium" },
          tabBarIcon: ({ color, size, focused }) => (
            <View style={{ position: "relative" }}>
              <Setting2
                size={size}
                color={color}
                variant={focused ? "Bold" : "Linear"}
              />
              {!person?.emailVerified && (
                <View
                  style={{
                    position: "absolute",
                    top: -7,
                    right: -3,
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: 50,
                  }}
                >
                  <Information
                    variant="Bulk"
                    size={10}
                    color={Colors.created}
                  />
                </View>
              )}
            </View>
          ),
        }}
        redirect={person?.role === PersonRole.ADMIN}
      />
    </Tabs>
  );
}
