import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { PersonRole } from "@/app/data/models";
import SuccessBottomSheet from "@/components/BottomSheet/Success";
import { formatDateWithMonth } from "@/components/Cards/AppointmentCard";
import { ProgressBar } from "@/components/UI/ProgressBar";
import globlaStyle from "@/globlaStyle";
import { getDayOfWeek } from "@/utils";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import { useIsFocused } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import {
  Calendar,
  Clock,
  DirectboxNotif,
  Home2,
  Profile,
} from "iconsax-react-native";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View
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
  const { authData, person } = useAuth();

  const bottomSheetRef = useRef<BottomSheet>(null);
  const [loading, setLoading] = useState(false);
  const [customerName, setCustomerName] = useState<string>(""); // Fixed typo: setcustomerName -> setCustomerName

  const {
    selectedEmployee,
    selectedServices,
    selectedDate,
    selectedTime,
    storeId,
    employeeSingular,
    storeName,
    employeeName,
    employeesPlural,
    logoUrl,
  } = useLocalSearchParams<{
    storeId: string;
    selectedEmployee: string;
    selectedServices: any;
    selectedDate: string;
    employeeName: string;
    employeesPlural: string;
    selectedTime: any;
    employeeSingular: string;
    storeName: string;
    logoUrl: string;
  }>();

  const parsedServices = useMemo(
    () => JSON.parse(selectedServices),
    [selectedServices]
  );
  const serviceArray = useMemo(
    () => Object.values(parsedServices),
    [parsedServices]
  );
  const serviceIds = serviceArray.map((service: any) => service.id);

  const handleScheduleAppointment = useCallback(async () => {
    if (loading) return;
    Keyboard.dismiss();
    Haptics.impactAsync();
    setLoading(true);

    if (person?.role !== PersonRole.CUSTOMER && customerName.trim() === "") {
      Alert.alert("Appointment", "Enter a valid customer name", [
        { text: "Ok" },
      ]);
      setLoading(false);
      return;
    }

    if (!person?.emailVerified && person?.role === PersonRole.CUSTOMER) {
      Alert.alert("Verification", "First you need to verify your email", [
        {
          text: "Ok",
          onPress: () => router.replace("/(authenticated)/(tabs)/settings"),
        },
      ]);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `${Urls.backend}/appointment?personId=${person?.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authData?.accessToken}`,
            "Tenant-Id": TenantConfig.tenantId,
          },
          body: JSON.stringify({
            services: serviceIds,
            employee: {
              id: selectedEmployee,
            },
            customer: person,
            date: selectedDate,
            startTime: selectedTime,
            customerName,
          }),
        }
      );

      if (response.ok) {
        bottomSheetRef.current?.expand();
      } else if (response.status === 409) {
        Alert.alert(
          "Appointment",
          "In the meantime, someone has scheduled an overlapping appointment, please choose a new time.",
          [
            {
              text: "Proceed",
              onPress: () =>
                router.dismissTo({
                  pathname: "/(authenticated)/(schedule)/select-employee",
                  params: {
                    id: storeId,
                    storeName: storeName,
                    employeeSingular: employeeSingular,
                    employeesPlural,
                  },
                }),
            },
          ]
        );
      } else {
        Alert.alert(
          "There was a problem scheduling your appointment, please try again."
        );
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }, [
    loading,
    person,
    customerName,
    authData?.accessToken,
    selectedDate,
    selectedTime,
    serviceArray,
    employeeName,
  ]);

  const appointmentDetails = [
    {
      icon: <Profile variant="TwoTone" size={21} color={Colors.primary} />,
      label: employeeSingular + ": ",
      value: `${employeeName}`,
    },
    {
      icon: <DirectboxNotif variant="TwoTone" size={21} color={Colors.primary} />,
      label: "Service: ",
      value: serviceArray.map((service: any, index: number) => (
        <Text key={index}>
          {service.name}
          {index !== serviceArray?.length - 1 ? ", " : ""}
        </Text>
      )),
    },
    {
      icon: <Calendar variant="TwoTone" size={21} color={Colors.primary} />,
      label: "Date: ",
      value: `${formatDateWithMonth(selectedDate)} - ${getDayOfWeek(selectedDate)}`,
    },
    {
      icon: <Clock variant="TwoTone" size={21} color={Colors.primary} />,
      label: "Time: ",
      value: selectedTime,
    },
  ];

  const backToHomeScreen = useCallback(() => {
    router.dismissTo("/home");
  }, []);

  const progress = useSharedValue(0.8);
  const isFocused = useIsFocused();

  useEffect(() => {
    let isMounted = true;
    if (isFocused && isMounted) {
      progress.value = withDelay(
        150,
        withTiming(1, { duration: 800, easing: Easing.out(Easing.cubic) })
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

  return (
    <SafeAreaView
      style={[
        globlaStyle.AndroidSafeArea,
        { flex: 1, backgroundColor: Colors.white },
      ]}
    >
      <Stack.Screen
        options={{
          title: "Last step",
          headerRight: () => (
            <TouchableOpacity onPress={handleScheduleAppointment}>
              {loading ? (
                <ActivityIndicator size={"small"} color={Colors.black} />
              ) : (
                <Text style={{ fontFamily: "medium", color: Colors.primary }}>
                  Create
                </Text>
              )}
            </TouchableOpacity>
          ),
        }}
      />

      <Animated.ScrollView
        entering={FadeIn.delay(50)}
        contentContainerStyle={{ flexGrow: 1 }}
        style={{
          backgroundColor: Colors.white,
        }}
      >
        <ProgressBar animatedStyle={animatedStyle} />

        <View
          style={{
            flex: 1,
            justifyContent: "space-between",
            backgroundColor: Colors.white,
          }}
        >
          <View>
            <View style={{ paddingHorizontal: 16, marginTop: 50 }}>
              <Text style={globlaStyle.scheduleScreenTitle}>Almost Done</Text>
              <Text style={globlaStyle.scheduleScreenSubTitle}>
                Check the details and confirm {"\n"} your appointment
              </Text>
            </View>

            <View
              style={{ paddingHorizontal: 16, marginTop: 32, marginBottom: 10 }}
            >
              {person?.role !== PersonRole.CUSTOMER && (
                <View
                  style={{
                    borderWidth: 2,
                    borderColor: Colors.primary + "8A",
                    backgroundColor: Colors.gray,
                    marginBottom: 8,
                    borderRadius: 28,
                    paddingHorizontal: 14,
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <View
                    style={{
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundColor: Colors.white,
                      width: 50,
                      marginRight: 16,
                      height: 50,
                      borderRadius: 50,
                    }}
                  >
                    <Profile
                      variant="TwoTone"
                      size={21}
                      color={Colors.primary}
                    />
                  </View>
                  <TextInput
                    selectionColor={Colors.black + "8A"}
                    value={customerName}
                    onChangeText={setCustomerName}
                    placeholderTextColor={Colors.black + "9A"}
                    placeholder="Customer name"
                    style={{
                      flex: 1,
                      textTransform: "capitalize",
                      color: Colors.black,
                      paddingVertical: 28.3,
                      fontFamily: "medium",
                    }}
                  />
                </View>
              )}

              <View
                style={{
                  borderRadius: 32,
                }}
              >
                <FlashList
                  estimatedItemSize={78}
                  scrollEnabled={false}
                  data={appointmentDetails}
                  ItemSeparatorComponent={() => <View style={{ height: 6 }} />}
                  renderItem={({ item }) => (
                    <AppointmentDetailItem
                      icon={item.icon}
                      label={item.label}
                      value={item.value}
                    />
                  )}
                  keyExtractor={(item, index) => index.toString()}
                />
              </View>
            </View>
          </View>
        </View>
      </Animated.ScrollView>

      <Portal>
        <SuccessBottomSheet
          snapPoints="80%"
          ref={bottomSheetRef}
          onContinue={backToHomeScreen}
          buttonLabel="Back to home"
          icon={<Home2 variant="TwoTone" size={18} color={Colors.primary} />}
          message={`Successfully created ${"\n"}an appointment`}
        />
      </Portal>
    </SafeAreaView>
  );
};

interface AppointmentDetailItemProps {
  icon: React.ReactNode;
  logoUrl?: string;
  label?: string;
  value: string | React.ReactNode;
}

const AppointmentDetailItem = React.memo(
  ({ icon, label, value }: AppointmentDetailItemProps) => (
    <View
      style={{
        padding: 14,
        paddingVertical: 12,
        borderRadius: 28,
        backgroundColor: Colors.gray,
        flex: 1,
        display: "flex",
      }}
    >
      <View
        style={{ display: "flex", flexDirection: "row", alignItems: "center" }}
      >
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: Colors.white,
            width: 50,
            height: 50,
            borderRadius: 50,
          }}
        >
          {icon}
        </View>

        <Text
          style={{
            fontFamily: "medium",
            textTransform: "capitalize",
            color: Colors.black + "8A",
            marginLeft: 16,
          }}
        >
          {label} <Text style={{ color: Colors.black }}>{value}</Text>
        </Text>
      </View>
    </View>
  ),
  (prevProps, nextProps) =>
    prevProps.value === nextProps.value && prevProps.label === nextProps.label
);

export default React.memo(Page);
