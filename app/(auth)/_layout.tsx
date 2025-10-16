import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { router } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { getToken, handleBack } from "@/utils";
import { useAuth } from "../AuthContext";
import { View, ActivityIndicator, TouchableOpacity, Text } from "react-native";
import Colors from "../constants/Colors";
import { ArrowLeft, CloseCircle } from "iconsax-react-native";
import { Pressable } from "react-native";

SplashScreen.preventAutoHideAsync();

const Layout = () => {
  const [authChecked, setAuthChecked] = useState(false);
  const [appIsReady, setAppIsReady] = useState(false);
  const { person, fetchPerson } = useAuth();

  const [fontsLoaded, fontError] = useFonts({
    regular: require("../../assets/fonts/Onest-Regular.ttf"),
    medium: require("../../assets/fonts/Onest-Medium.ttf"),
    semiBold: require("../../assets/fonts/Onest-SemiBold.ttf"),
    bold: require("../../assets/fonts/Onest-Bold.ttf"),
    black: require("../../assets/fonts/Onest-Black.ttf"),
  });

  useEffect(() => {
    const checkAuthStatus = async () => {
      if (authChecked) return;

      try {
        const secureStoreToken = await getToken();
        if (secureStoreToken) {
          const { token, expirationDate } = secureStoreToken;
          const isTokenValid =
            token && expirationDate && new Date(expirationDate) > new Date();

          if (isTokenValid) {
            await fetchPerson(token ?? null, expirationDate ?? null);
          }
        }
      } catch (error) {
        setAuthChecked(false);
      } finally {
        setAuthChecked(true);
      }
    };

    checkAuthStatus();
  }, [fetchPerson, authChecked]);

  useEffect(() => {
    const prepare = async () => {
      if (fontsLoaded && authChecked) {
        if (person) {
          router.replace("/(authenticated)/(tabs)/home");
        }
        setAppIsReady(true);
      }
    };

    prepare();
  }, [fontsLoaded, authChecked, person]);

  useEffect(() => {
    const hideSplash = async () => {
      if (appIsReady) {
        await SplashScreen.hideAsync();
      }
    };

    hideSplash();
  }, [appIsReady]);

  if (!fontsLoaded || !appIsReady) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.white,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="small" color={Colors.black} />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="index"
        options={{
          animation: "fade",
          animationDuration: 300,
          gestureEnabled: false,
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="register"
        options={{
          headerShown: true,
          title: "Create Account",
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
            <TouchableOpacity onPress={() => router.dismissTo("/")}>
              <Text style={{ fontFamily: "medium", color: Colors.cancel }}>
                Cancel
              </Text>
            </TouchableOpacity>
          ),
        }}
      />

      <Stack.Screen
        name="sign-in"
        options={{
          headerShown: true,
          title: "Log in",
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
            <TouchableOpacity onPress={() => router.dismissTo("/")}>
              <Text style={{ fontFamily: "medium", color: Colors.cancel }}>
                Cancel
              </Text>
            </TouchableOpacity>
          ),
        }}
      />
    </Stack>
  );
};

export default Layout;
