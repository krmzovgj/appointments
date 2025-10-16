import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { ProgressBar } from "@/components/UI/ProgressBar";
import globlaStyle from "@/globlaStyle";
import { useIsFocused } from "@react-navigation/native";
import dayjs from "dayjs";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { ArrowLeft, ArrowRight } from "iconsax-react-native";
import moment from "moment";
import React, { useCallback, useEffect, useMemo, useState } from "react"; // Added useCallback, useMemo
import {
  Alert,
  SafeAreaView,
  ScrollView,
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
import DateTimePicker from "react-native-ui-datepicker";

const Page = () => {
  const {
    selectedServices,
    selectedEmployee,
    employeeSingular,
    employeePlural,
    storeName,
    selectedServiceIds,
    logoUrl,
    employeeName,
  } = useLocalSearchParams();
  const { authData } = useAuth();

  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [disabledDates, setDisabledDates] = useState<string[]>([]);

  useEffect(() => {
    const fetchDates = async () => {
      try {
        const response = await fetch(
          `${Urls.backend}/dates?employeeId=${selectedEmployee}&servicesIds=${selectedServiceIds}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${authData?.accessToken}`,
              "Tenant-Id": TenantConfig.tenantId,
            },
          }
        );
        if (!response.ok)
          throw new Error(`HTTP error! Status: ${response.status}`);
        const data = await response.json();
        setDisabledDates(data);
      } catch (error) {
        Alert.alert("Error", "Could not load dates, please try again.");
      }
    };
    fetchDates();
  }, [selectedEmployee, selectedServiceIds, authData?.accessToken]);

  const handleNext = useCallback(() => {
    const formattedDate = selectedDate.format("YYYY-MM-DD");
    if (!formattedDate) {
      Alert.alert("Choose a date for your appointment");
    } else if (disabledDates.includes(formattedDate)) {
      Alert.alert("We're not working today, try another day :)");
    } else {
      router.push({
        pathname: "/(authenticated)/(schedule)/select-time",
        params: {
          selectedServices,
          selectedEmployee,
          selectedDate: formattedDate,
          selectedServiceIds,
          employeePlural,
          employeeSingular,
          employeeName,
          storeName,
          logoUrl,
        },
      });
    }
  }, [
    selectedDate,
    disabledDates,
    selectedServices,
    selectedEmployee,
    selectedServiceIds,
    employeePlural,
    employeeSingular,
    employeeName,
    storeName,
    logoUrl,
  ]);

  const handleDateChange = useCallback((params: any) => {
    Haptics.impactAsync();
    setSelectedDate(params.date);
  }, []);

  const progress = useSharedValue(0.4);
  const isFocused = useIsFocused();

  useEffect(() => {
    let isMounted = true;
    if (isFocused && isMounted) {
      progress.value = withDelay(
        150,
        withTiming(0.6, { duration: 800, easing: Easing.out(Easing.cubic) })
      );
    }
    return () => {
      isMounted = false;
      progress.value = 0;
    };
  }, [isFocused]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const maxDate = useMemo(() => dayjs().add(30, "days"), []);
  const nextIcon = useMemo(
    () => (
      <View
        style={{
          width: 42,
          height: 42,
          backgroundColor: Colors.black,
          borderRadius: 20,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ArrowRight variant="TwoTone" size={16} color={Colors.primary} />
      </View>
    ),
    []
  );
  const prevIcon = useMemo(
    () => (
      <View
        style={{
          width: 42,
          height: 42,
          backgroundColor: Colors.black,
          borderRadius: 20,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ArrowLeft variant="TwoTone" size={16} color={Colors.primary} />
      </View>
    ),
    []
  );

  return (
    <SafeAreaView style={[globlaStyle.AndroidSafeArea, { flex: 1 }]}>
      <Stack.Screen
        options={{
          title: "Date",
          headerRight: () => (
            <TouchableOpacity onPress={handleNext}>
              <Text style={{ fontFamily: "medium", color: Colors.primary }}>
                Proceed
              </Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Animated.View
        style={{ height: "100%", backgroundColor: Colors.white }}
        entering={FadeIn.delay(50)}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          style={{ backgroundColor: Colors.white, position: "relative" }}
        >
          <ProgressBar animatedStyle={animatedStyle} />
          <View
            style={{
              flex: 1,
              backgroundColor: Colors.white,
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flex: 1 }}>
              <View style={{ paddingHorizontal: 16, marginTop: 50 }}>
                <Text style={globlaStyle.scheduleScreenTitle}>Choose Date</Text>
                <Text style={globlaStyle.scheduleScreenSubTitle}>
                  Choose a valid date for {"\n"}your appointment
                </Text>
              </View>
              <View
                style={{
                  marginTop: 32,
                  marginHorizontal: 12,
                  backgroundColor: Colors.gray,
                  padding: 8,
                  borderRadius: 26,
                }}
              >
                <DateTimePicker
                  disabledDates={(date) =>
                    disabledDates.includes(dayjs(date).format("YYYY-MM-DD"))
                  }
                  maxDate={maxDate}
                  weekDaysContainerStyle={{ borderColor: "transparent" }}
                  todayTextStyle={{ color: Colors.primary }}
                  todayContainerStyle={{ borderWidth: 0 }}
                  weekDaysTextStyle={{
                    fontFamily: "medium",
                    color: Colors.black + "9A",
                    textTransform: "capitalize",
                  }}
                  firstDayOfWeek={1}
                  minDate={moment().format("YYYY-MM-DD")}
                  dayContainerStyle={{
                    borderRadius: "50%",
                    width: 40,
                    height: 40,
                  }}
                  selectedItemColor={Colors.black}
                  selectedTextStyle={{
                    fontFamily: "medium",
                    color: Colors.primary,
                  }}
                  headerTextStyle={{
                    fontFamily: "medium",
                    fontSize: 18,
                    color: Colors.black,
                  }}
                  calendarTextStyle={{
                    fontFamily: "medium",
                    color: Colors.black,
                  }}
                  headerButtonsPosition="right"
                  mode="single"
                  buttonNextIcon={nextIcon}
                  buttonPrevIcon={prevIcon}
                  date={selectedDate}
                  onChange={handleDateChange}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
};

export default React.memo(Page);
