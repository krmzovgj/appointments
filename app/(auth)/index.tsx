import { View, Text, SafeAreaView, Pressable, StyleSheet, ScrollView } from "react-native";
import React, { useEffect, useRef, useCallback } from "react";
import { router } from "expo-router";
import PrimaryButton from "@/components/Buttons/PrimaryButton";
import { Add, Flash, Instagram, Login, MessageQuestion, ProfileAdd, RecordCircle } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
import SecondaryButton from "@/components/Buttons/SecondaryButton";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import BottomSheet from "@gorhom/bottom-sheet";
import globlaStyle from "@/globlaStyle";
import * as WebBrowser from "expo-web-browser";
import Animated, { FadeIn } from "react-native-reanimated";

const Page = () => {
  const welcomeRef = useRef<BottomSheet>(null);
  const infoSheet = useRef<BottomSheet>(null);

  const openBrowser = useCallback(async () => {
    await WebBrowser.openBrowserAsync("https://www.instagram.com/ap.ments/");
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => infoSheet.current?.expand(), 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleInfoSheetOpen = () => infoSheet.current?.expand();

  return (
    <SafeAreaView style={[globlaStyle.AndroidSafeArea, { flex: 1, backgroundColor: Colors.white }]}>
      <View style={{ justifyContent: "space-evenly", flex: 1, alignItems: "center" }}>
        <Animated.View entering={FadeIn.delay(100)}>
          <Text style={{ fontFamily: "black", color: Colors.black, fontSize: 40 }}>ap.ments</Text>
          <Pressable onPress={handleInfoSheetOpen} style={{ justifyContent: "center", alignItems: "center", borderRadius: 50, backgroundColor: Colors.black, paddingVertical: 10, marginTop: 20, paddingHorizontal: 12, alignSelf: "center", flexDirection: "row", columnGap: 6 }}>
            <MessageQuestion style={{ marginTop: 1 }} variant="Bold" size={18} color={Colors.white} />
            <Text style={{ fontFamily: "medium", color: Colors.white }}>What's <Text style={{ color: Colors.primary }}>ap.ments</Text></Text>
          </Pressable>
        </Animated.View>
        <View />
      </View>

      <ReusableBottomSheet hideBackdrop={true} ref={welcomeRef} snapPoints={["44%"]} enablePanDownToClose={false} detached={true} backdropPressBehavior="none" index={0}>
        <View style={{ flex: 1, justifyContent: "space-evenly" }}>
          <View>
            <Flash variant="Bold" size={56} color={Colors.black} />
            <View style={{ marginTop: 20, marginLeft: 4 }}>
              <Text style={{ fontFamily: "medium", fontSize: 24, color: Colors.black }}>Welcome!</Text>
              <Text style={{ fontFamily: "medium", color: Colors.black + "9A", marginTop: 5 }}>ap.ments is a demo of a personalized platform designed for service-based business</Text>
            </View>
          </View>
          <View>
            <View style={{ display: "flex", flexDirection: "column" }}>
              <PrimaryButton label="Log In" icon={<Login variant="TwoTone" size={18} color={Colors.white} />} onPress={() => router.push("/(auth)/sign-in")} />
              <SecondaryButton color={Colors.white} label="Create Account" icon={<ProfileAdd variant="TwoTone" size={18} color={Colors.black} />} onPress={() => router.push("/(auth)/register/name")} />
            </View>
          </View>
        </View>
      </ReusableBottomSheet>

      <ReusableBottomSheet index={-1} ref={infoSheet} snapPoints={["94%"]}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "space-between" }} style={{ marginTop: 10 }}>
          <View>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <Text style={{ fontSize: 20, fontFamily: "semiBold", color: Colors.black }}>What's ap.ments?</Text>
              <Pressable onPress={() => infoSheet.current?.close()} style={{ display: "flex", justifyContent: "center", alignItems: "center", width: 34, height: 34, backgroundColor: Colors.gray, borderRadius: 50 }}>
                <View style={{ transform: "rotate(-45deg)" }}><Add variant="Linear" size={20} color={Colors.black} /></View>
              </Pressable>
            </View>
            <Text style={{ marginTop: 40, lineHeight: 20, fontFamily: "medium", color: Colors.black }}>
              {"\n"}<RecordCircle variant="Bold" size={10} color={Colors.primary} /> ap.ments is a demo of a <Text style={{ fontFamily: "semiBold" }}>personalized platform</Text> designed for businesses like barbershops, beauty studios, massage studios, or any other <Text style={{ fontFamily: "semiBold" }}>service-based business</Text>. Offer seamless <Text style={{ fontFamily: "semiBold" }}>appointment booking</Text> and showcase your products - all in one place!
            </Text>
            <Text style={{ fontFamily: "semiBold", color: Colors.black, marginTop: 30, marginBottom: 6, fontSize: 16 }}>Key Features:</Text>
            <Text style={{ fontFamily: "medium", color: Colors.black }}>
              {"\n"}<RecordCircle variant="Bold" size={10} color={Colors.primary} /> <Text style={{ fontFamily: "semiBold" }}>Effortless Appointment Scheduling</Text> – Clients can easily book services at their convenience. {"\n"}
              {"\n"}<RecordCircle variant="Bold" size={10} color={Colors.primary} /> <Text style={{ fontFamily: "semiBold" }}>Integrated Product Marketing</Text> – Showcase and promote your products within the app. {"\n"}
              {"\n"}<RecordCircle variant="Bold" size={10} color={Colors.primary} /> <Text style={{ fontFamily: "semiBold" }}>Customizable for Any Business</Text> – Tailored solutions for beauty, wellness, and service-based businesses. {"\n"}
              {"\n"}<RecordCircle variant="Bold" size={10} color={Colors.primary} /> <Text style={{ fontFamily: "semiBold" }}>User-Friendly Interface</Text> – A smooth, professional experience for both businesses and clients. {"\n"}
              {"\n"}<RecordCircle variant="Bold" size={10} color={Colors.primary} /> <Text style={{ fontFamily: "semiBold" }}>Smart Notifications</Text> – Stay on top of bookings with automated reminders.
            </Text>
          </View>
          <View>
            <Text style={{ fontFamily: "semiBold", color: Colors.black, marginBottom: 20, textAlign: "center" }}>Are you a business owner?</Text>
            <View style={styles.permissionButtons}>
              <Pressable onPress={() => infoSheet.current?.close()} style={styles.permissionButton}><Text style={styles.buttonText}>Later</Text></Pressable>
              <Pressable onPress={openBrowser} style={[styles.permissionButton, styles.enableButton]}><Instagram variant="TwoTone" size={16} color={Colors.primary} /><Text style={[styles.buttonText, { color: Colors.white }]}>Contact</Text></Pressable>
            </View>
          </View>
        </ScrollView>
      </ReusableBottomSheet>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  permissionButtons: { flexDirection: "row", alignItems: "center", columnGap: 10 },
  permissionButton: { flexDirection: "row", columnGap: 6, justifyContent: "center", alignItems: "center", paddingVertical: 20, borderRadius: 50, flex: 1, backgroundColor: Colors.gray },
  enableButton: { backgroundColor: Colors.black },
  buttonText: { fontFamily: "medium", color: Colors.black },
});

export default React.memo(Page);