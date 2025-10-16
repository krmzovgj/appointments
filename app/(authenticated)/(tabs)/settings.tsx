import Colors from "@/app/constants/Colors";
import EmailVerification from "@/components/Screens/Settings/EmailVerification";
import MenuSection from "@/components/Screens/Settings/MenuSection";
import ProfileHeader from "@/components/Screens/Settings/ProfileHeader";
import globlaStyle from "@/globlaStyle";
import BottomSheet from "@gorhom/bottom-sheet";
import { Stack } from "expo-router";
import React, { useCallback, useRef } from "react";
import { SafeAreaView, ScrollView, View } from "react-native";

const Page = () => {
  const emailStatusBottomSheetRef = useRef<BottomSheet>(null);
  const emailOTPBottomSheet = useRef<BottomSheet>(null);
  const successBottomSheet = useRef<BottomSheet>(null);

  const openEmailStatus = useCallback(() => {
    emailStatusBottomSheetRef.current?.expand();
  }, []);

  return (
    <>
      <SafeAreaView
        style={[
          globlaStyle.AndroidSafeArea,
          { flex: 1, backgroundColor: Colors.white },
        ]}
      >
        <Stack.Screen
          options={{
            headerShadowVisible: false,
            headerShown: true,
            headerStyle: {
              backgroundColor: Colors.white,
            },
            title: "Settings",
            contentStyle: {
              paddingHorizontal: 16,
            },
            headerTitleStyle: {
              color: Colors.black,
              fontFamily: "medium",
            },
          }}
        />

        <View
          style={{
            flex: 1,
            paddingHorizontal: 16,
            backgroundColor: Colors.white,
          }}
        >
          <ScrollView
            contentContainerStyle={{
              paddingBottom: 20,
            }}
            showsVerticalScrollIndicator={false}
          >
            <ProfileHeader />
            <MenuSection onOpenEmailStatus={openEmailStatus} />
          </ScrollView>
        </View>
      </SafeAreaView>
      
      <EmailVerification
        emailStatusBottomSheetRef={emailStatusBottomSheetRef}
        emailOTPBottomSheet={emailOTPBottomSheet}
        successBottomSheet={successBottomSheet}
      />
    </>
  );
};

export default React.memo(Page);
