import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import globlaStyle from "@/globlaStyle";
import * as Notifications from "expo-notifications";
import { router, Stack } from "expo-router";
import { ArrowLeft } from "iconsax-react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Switch, Text, TouchableOpacity, View } from "react-native";

async function registerForPushNotificationsAsync(): Promise<string | null> {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== "granted") {
    return null;
  }
  const token = (await Notifications.getExpoPushTokenAsync()).data;
  return token;
}

const Page = () => {
  const { person, authData } = useAuth();
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const responseListener = useRef<Notifications.Subscription | undefined>();

  // Initialize token from person data
  useEffect(() => {
    if (person?.expoPushToken && !expoPushToken) {
      setExpoPushToken(person.expoPushToken);
    }
  }, [person?.expoPushToken]);

  const handleRegisterForPushNotifications = useCallback(async () => {
    setIsLoading(true);
    try {
      const token = await registerForPushNotificationsAsync();
      setExpoPushToken(token);
    } catch (error: unknown) {
      setExpoPushToken(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleToggleSwitch = async (value: boolean) => {
    if (isLoading) return;
    setIsLoading(true);

    if (value) {
      await handleRegisterForPushNotifications();
    } else {
      setExpoPushToken(null);
      await saveExpoPushToken("");
    }
    setIsLoading(false);
  };

  const saveExpoPushToken = async (token: string) => {
    if (!person?.id || !authData?.accessToken) return;

    const controller = new AbortController();
    try {
      const response = await fetch(
        `${Urls.backend}/person/${person.id}/expo-push-token`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authData.accessToken}`,
            "Tenant-Id": TenantConfig.tenantId,
          },
          body: JSON.stringify({ expoPushToken: token }),
          signal: controller.signal,
        }
      );
      if (!response.ok) {
        throw new Error("Failed to save push token");
      }
    } catch (error: unknown) {}
    return () => controller.abort();
  };

  useEffect(() => {
    if (isLoading || !expoPushToken || expoPushToken === person?.expoPushToken)
      return;
    saveExpoPushToken(expoPushToken);
  }, [expoPushToken, person?.id, authData?.accessToken, isLoading]);

  return (
    <View
      style={[
        globlaStyle.AndroidSafeArea,
        { flex: 1, backgroundColor: Colors.white },
      ]}
    >
      <Stack.Screen
        options={{
          title: "Notification Settings",
          headerStyle: { backgroundColor: Colors.white },
          headerTitleStyle: { color: Colors.black, fontFamily: "medium" },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <ArrowLeft variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
      />

      <View
        style={{
          justifyContent: "space-around",
          flex: 1,
          flexDirection: "column",
          paddingHorizontal: 16,
        }}
      >
        <View>
          <Text
            style={{
              fontSize: 24,
              fontFamily: "medium",
              color: Colors.black,
              textAlign: "center",
            }}
          >
            Push Notifications
          </Text>
          <Text
            style={{
              textAlign: "center",
              fontFamily: "medium",
              color: `${Colors.black}9A`,
              marginTop: 10,
            }}
          >
            Turn on push notifications to get updates {"\n"}about your
            appointments
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              padding: 24,
              marginTop: 30,
              borderRadius: 26,
              backgroundColor: Colors.gray,
            }}
          >
            <View>
              <Text
                style={{
                  fontFamily: "medium",
                  marginBottom: 2,
                  fontSize: 13,
                  color: `${Colors.black}9A`,
                }}
              >
                Updates
              </Text>
              <Text
                style={{
                  fontFamily: "medium",
                  fontSize: 15,
                  color: Colors.black,
                }}
              >
                Push Notifications
              </Text>
            </View>
            <Switch
              trackColor={{
                false: Colors.black,
                true: Colors.primary,
              }}
              onValueChange={handleToggleSwitch}
              value={!!expoPushToken}
              disabled={isLoading}
            />
          </View>
        </View>

        <View></View>
        <View></View>
      </View>
    </View>
  );
};

export default Page;
