import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { LoadingIndicator } from "@/components/Screens/TimeSlots/LoadingIndicator";
import { NoSlotsMessage } from "@/components/Screens/TimeSlots/NoSlots";
import { TimeSlotsList } from "@/components/Screens/TimeSlots/TimeSlotList";
import { TitleSection } from "@/components/Screens/TimeSlots/TitleSection";
import { ProgressBar } from "@/components/UI/ProgressBar";
import globlaStyle from "@/globlaStyle";
import { useIsFocused } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

const Page = () => {
  const {
    selectedServices,
    selectedEmployee,
    selectedDate,
    employeeSingular,
    employeeName,
    storeName,
    selectedServiceIds,
    logoUrl,
  } = useLocalSearchParams();
  const { authData } = useAuth();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [loading, setloading] = useState(false);
  const [timeSlots, settimeSlots] = useState<any>([]);
  const viewableItems = useSharedValue([]);
  const progress = useSharedValue(0.6);
  const isFocused = useIsFocused();

  const fetchTimeSlots = useCallback(async () => {
    try {
      setloading(true);
      const response = await fetch(
        `${Urls.backend}/slots?employeeId=${selectedEmployee}&date=${selectedDate}&servicesIds=${selectedServiceIds}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authData?.accessToken}`,
            "Tenant-Id": TenantConfig.tenantId,
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        settimeSlots(data);
      }
    } catch (error) {
    } finally {
      setloading(false);
    }
  }, [
    selectedEmployee,
    selectedDate,
    selectedServiceIds,
    authData?.accessToken,
  ]);

  useEffect(() => {
    fetchTimeSlots();
  }, [fetchTimeSlots]);

  useEffect(() => {
    let isMounted = true;
    if (isFocused && isMounted) {
      progress.value = withDelay(
        150,
        withTiming(0.8, { duration: 800, easing: Easing.out(Easing.cubic) })
      );
    }
    return () => {
      isMounted = false;
      progress.value = 0;
    };
  }, [isFocused]);

  useEffect(() => {
    if (timeSlots?.length < 0) {
      Alert.alert(
        "Appointment",
        "There was a problem finding free time slot for your appointment.",
        [
          {
            text: "Go back",
            style: "default",
            onPress: () =>
              router.push("/(authenticated)/(schedule)/select-employee"),
          },
        ]
      );
    }
  }, [timeSlots]);

  const selectTime = useCallback((item: string) => {
    setSelectedTime(item);
    Haptics.impactAsync();
  }, []);

  const handleNext = useCallback(() => {
    if (isTimeInPast(selectedTime)) {
      Alert.alert("The time you selected is in the past.");
    } else if (!selectedTime) {
      Alert.alert("Choose a time for your appointment.");
    } else {
      router.push({
        pathname: "/(authenticated)/(schedule)/confirm-schedule",
        params: {
          employeeName,
          selectedEmployee,
          selectedServices,
          selectedDate,
          selectedTime,
          employeeSingular,
          storeName,
          logoUrl,
        },
      });
    }
  }, [
    selectedTime,
    employeeName,
    selectedEmployee,
    selectedServices,
    selectedDate,
    employeeSingular,
    storeName,
    logoUrl,
  ]);

  const isTimeInPast = useCallback(
    (selectedTime: any) => {
      if (!selectedTime) return false;
      const currentDate = new Date();
      const selectedDateTime = new Date(`${selectedDate}T${selectedTime}:00`);
      return selectedDateTime < currentDate;
    },
    [selectedDate]
  );

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const isMessageObject = useCallback(
    (timeSlots: any) => timeSlots.message !== undefined,
    []
  );

  const headerRight = useMemo(
    () => (
      <TouchableOpacity onPress={handleNext}>
        <Text style={{ fontFamily: "medium", color: Colors.primary }}>
          Proceed
        </Text>
      </TouchableOpacity>
    ),
    [handleNext]
  );

  return (
    <SafeAreaView style={[globlaStyle.AndroidSafeArea]}>
      <Stack.Screen
        options={{ title: "Time", headerRight: () => headerRight }}
      />
      <Animated.View
        entering={FadeIn.delay(50)}
        style={{ flex: 1, backgroundColor: Colors.white }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: Colors.white,
            flexDirection: "column",
          }}
        >
          <ProgressBar animatedStyle={animatedStyle} />
          <TitleSection />
          {loading && timeSlots.length === 0 ? (
            <LoadingIndicator />
          ) : (
            <View style={{ flex: 1 }}>
              {isMessageObject(timeSlots) ? (
                <NoSlotsMessage
                  message={timeSlots?.message}
                  selectedDate={selectedDate}
                />
              ) : timeSlots?.length === 0 ? (
                <NoSlotsMessage selectedDate={selectedDate} />
              ) : (
                <TimeSlotsList
                  timeSlots={timeSlots}
                  selectedTime={selectedTime}
                  viewableItems={viewableItems}
                  selectTime={selectTime}
                />
              )}
            </View>
          )}
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

export default React.memo(Page);
