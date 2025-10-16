import PrimaryButton from "@/components/Buttons/PrimaryButton";
import globlaStyle from "@/globlaStyle";
import { PortalProvider } from "@gorhom/portal";
import NetInfo from "@react-native-community/netinfo";
import { useFonts } from "expo-font";
import * as Notifications from "expo-notifications";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { initializeApp } from "firebase/app";
import { EmojiSad, Refresh, WifiSquare } from "iconsax-react-native";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Pressable, SafeAreaView, StatusBar, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";
import {
  configureReanimatedLogger,
  ReanimatedLogLevel,
} from "react-native-reanimated";
import AuthProvider from "./AuthContext";
import Colors from "./constants/Colors";
import TenantConfig from "./constants/TenantConfig";
import Urls from "./constants/Urls";

// Prevent splash screen from auto-hiding until we're ready
SplashScreen.preventAutoHideAsync();

const firebaseConfig = {
  apiKey: "AIzaSyADsWvHa-hGlUXnoRXBC3QqBvC7xZ1JoGs",
  projectId: "appointmentsnotifications",
  messagingSenderId: "221028196889",
  appId: "1:221028196889:android:7645f7b88a11cdb1a8c088",
};

const app = initializeApp(firebaseConfig);

configureReanimatedLogger({
  level: ReanimatedLogLevel.warn,
  strict: false,
});

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutContent />
    </AuthProvider>
  );
}

function RootLayoutContent() {
  const [isLoading, setIsLoading] = useState(false);
  const [isBackendReachable, setIsBackendReachable] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  const [fontsLoaded, fontError] = useFonts({
    regular: require("../assets/fonts/Onest-Regular.ttf"),
    medium: require("../assets/fonts/Onest-Medium.ttf"),
    semiBold: require("../assets/fonts/Onest-SemiBold.ttf"),
    bold: require("../assets/fonts/Onest-Bold.ttf"),
    black: require("../assets/fonts/Onest-Black.ttf"),
  });

  useEffect(() => {
    const subscription = NetInfo.addEventListener((state) => {
      setIsOffline(!state.isConnected);
    });
    return () => subscription();
  }, []);

  const checkBackendReachability = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${Urls.backend}/ping`, {
        method: "GET",
        headers: { "TENANT-ID": TenantConfig.tenantId },
      });
      setIsBackendReachable(response.ok);
    } catch (error) {
      setIsBackendReachable(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const prepareApp = async () => {
      try {
        if (fontsLoaded && !fontError) {
          if (!isOffline) {
            await checkBackendReachability();
          }
          await SplashScreen.hideAsync();
        }
      } catch (e) {}
    };

    prepareApp();
  }, [fontsLoaded, fontError, isOffline, checkBackendReachability]);

  SplashScreen.hideAsync();

  if (!fontsLoaded || (isLoading && !isOffline && !isBackendReachable)) {
    return (
      <SafeAreaView
        style={[
          globlaStyle.AndroidSafeArea,
          { flex: 1, backgroundColor: Colors.white },
        ]}
      >
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="small" color={Colors.black} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.white }}>
      <StatusBar barStyle="default" />
      {isOffline ? (
        <SafeAreaView
          style={[
            globlaStyle.AndroidSafeArea,
            {
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: Colors.white,
            },
          ]}
        >
          <View
            style={{
              paddingHorizontal: 34,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <WifiSquare variant="Bulk" size={68} color={Colors.black} />
            <Text
              style={{
                textAlign: "center",
                marginTop: 18,
                fontFamily: "medium",
                color: "#00000095",
              }}
            >
              No internet connection. {"\n"}Check your connection and try again.
            </Text>
            <Pressable
              style={{ marginTop: 12 }}
              onPress={checkBackendReachability}
            >
              <Text style={{ fontFamily: "medium" }}>Try again</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      ) : !isBackendReachable ? (
        <SafeAreaView
          style={[
            globlaStyle.AndroidSafeArea,
            {
              flex: 1,
              justifyContent: "space-between",
              backgroundColor: Colors.white,
            },
          ]}
        >
          <View
            style={{
              paddingHorizontal: 34,
              flex: 1,
              justifyContent: "space-between",
            }}
          >
            <View />
            <View style={{ justifyContent: "center", alignItems: "center" }}>
              <EmojiSad variant="Bulk" size={72} color={Colors.black} />
              <Text
                style={{
                  textAlign: "center",
                  marginTop: 18,
                  fontFamily: "medium",
                  color: Colors.black,
                }}
              >
                We apologize, we are currently unable to respond to your
                request. Please try again later.
              </Text>
              {isLoading && (
                <ActivityIndicator
                  style={{ marginTop: 10 }}
                  color={Colors.black}
                  size="small"
                />
              )}
            </View>
            <PrimaryButton
              icon={
                <Refresh variant="TwoTone" color={Colors.white} size={18} />
              }
              onPress={checkBackendReachability}
              label="Try Again"
            />
          </View>
        </SafeAreaView>
      ) : (
        <GestureHandlerRootView
          style={{ flex: 1, backgroundColor: Colors.white }}
        >
          <PortalProvider>
            <RootLayoutNav />
          </PortalProvider>
        </GestureHandlerRootView>
      )}
    </View>
  );
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen
        options={{
          gestureEnabled: false,
          animation: "fade",
          animationDuration: 300,
        }}
        name="(authenticated)"
      />
    </Stack>
  );
}
