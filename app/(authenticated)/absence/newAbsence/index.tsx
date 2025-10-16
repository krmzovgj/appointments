import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { PersonRole } from "@/app/data/models";
import { useStores } from "@/app/hooks/useStores";
import TextInputComponent from "@/components/TextInput";
import { handleBack } from "@/utils";
import dayjs from "dayjs";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { ArrowLeft, ArrowRight, TickCircle } from "iconsax-react-native";
import moment from "moment";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Alert, Keyboard, Pressable, SafeAreaView, ScrollView, Text, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import DateTimePicker from "react-native-ui-datepicker";

const Page = () => {
  const { edit, absence } = useLocalSearchParams();
  const { authData, currentEmployee, person } = useAuth();
  const parsedAbsence = typeof absence === "string" ? JSON.parse(absence) : null;

  const [loading, setloading] = useState(false);
  const [reason, setreason] = useState("");
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [absenceType, setabsenceType] = useState<"COLLECTIVE" | "INDIVIDUAL" | null>(null);

  const formattedStartDate = useMemo(() => dayjs(startDate).format("YYYY-MM-DD"), [startDate]);
  const formattedEndDate = useMemo(() => dayjs(endDate).format("YYYY-MM-DD"), [endDate]);

  useEffect(() => {
    if (edit && absence) {
      setreason(parsedAbsence.reason);
      setStartDate(parsedAbsence.startDate);
      setEndDate(parsedAbsence.endDate);
      setabsenceType(parsedAbsence.absenceType);
    }
  }, [edit, absence]);

  const toggleAbsenceType = useCallback((type: "COLLECTIVE" | "INDIVIDUAL" | null) => {
    Haptics.selectionAsync();
    setabsenceType((prev) => (prev === type ? null : type));
  }, []);

  const handleDateChange = useCallback((params: any) => {
    const { startDate, endDate } = params;
    setStartDate(startDate);
    setEndDate(endDate);
  }, []);

  const addAbsence = useCallback(async () => {
    if (!startDate && !endDate && !absenceType) {
      Alert.alert("Fill in the required fields");
      return;
    }
    try {
      setloading(true);
      const response = await fetch(`${Urls.backend}/absence`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authData?.accessToken}`,
          "Tenant-Id": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          absenceType: person?.role === PersonRole.MANAGER ? absenceType : "INDIVIDUAL",
          storeId: currentEmployee?.store.id,
          employeeId: person?.id,
          startDate: formattedStartDate,
          endDate: formattedEndDate,
          reason,
        }),
      });
      if (response.ok) {
        router.back();
      }
    } catch (error) {
    } finally {
      setloading(false);
    }
  }, [absenceType, formattedStartDate, formattedEndDate, reason, person, currentEmployee, authData]);

  const editAbsence = useCallback(async () => {
    try {
      setloading(true);
      const response = await fetch(`${Urls.backend}/absence`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authData?.accessToken}`,
          "Tenant-Id": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          id: parsedAbsence.id,
          absenceType: person?.role === PersonRole.MANAGER ? absenceType : "INDIVIDUAL",
          storeId: currentEmployee?.store.id,
          employeeId: person?.id,
          startDate: formattedStartDate,
          endDate: formattedEndDate,
          reason,
        }),
      });
      if (response.ok) {
        router.back();
      }
    } catch (error) {
    } finally {
      setloading(false);
    }
  }, [parsedAbsence, absenceType, formattedStartDate, formattedEndDate, reason, person, currentEmployee, authData]);

  const headerLeft = useMemo(() => (
    <TouchableOpacity onPress={() => handleBack()}>
      <Text style={{ fontFamily: "medium", color: Colors.black }}>Cancel</Text>
    </TouchableOpacity>
  ), []);

  const headerRight = useMemo(() => (
    loading ? (
      <ActivityIndicator size="small" color={Colors.black} />
    ) : (
      <TouchableOpacity onPress={edit ? editAbsence : addAbsence}>
        <Text style={{ fontFamily: "medium", color: Colors.primary }}>{edit ? "Save" : "Add"}</Text>
      </TouchableOpacity>
    )
  ), [loading, edit, editAbsence, addAbsence]);

  const nextIcon = useMemo(() => (
    <View style={{ width: 42, height: 42, backgroundColor: Colors.black, borderRadius: 20, justifyContent: "center", alignItems: "center" }}>
      <ArrowRight variant="TwoTone" size={16} color={Colors.white} />
    </View>
  ), []);

  const prevIcon = useMemo(() => (
    <View style={{ width: 42, height: 42, backgroundColor: Colors.black, borderRadius: 20, justifyContent: "center", alignItems: "center" }}>
      <ArrowLeft variant="TwoTone" size={16} color={Colors.white} />
    </View>
  ), []);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.gray }}>
      <SafeAreaView style={{ backgroundColor: Colors.gray }} />
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={{ flex: 1 }}>
          <Stack.Screen options={{
            headerShadowVisible: false,
            headerShown: true,
            headerStyle: { backgroundColor: Colors.white },
            headerTitleStyle: { fontFamily: "medium", color: Colors.black },
            title: edit ? "Absence" : "New Absence",
            headerLeft: () => headerLeft,
            headerRight: () => headerRight,
          }} />
          <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, paddingHorizontal: 16, backgroundColor: Colors.white }}>
            <View>
              <View>
                <TextInputComponent
                  autofocus={true}
                  InputKeyboardType="default"
                  placeholder="Absence reason"
                  placeholderColor={Colors.black + "9A"}
                  value={reason}
                  onChange={setreason}
                />
              </View>
              {person?.role === PersonRole.MANAGER && (
                <View style={{ flexDirection: "row", alignItems: "center", columnGap: 4 }}>
                  <Pressable
                    onPress={() => toggleAbsenceType("COLLECTIVE")}
                    style={{
                      paddingVertical: 20,
                      marginTop: 8,
                      flex: 1,
                      flexDirection: "row",
                      alignItems: "center",
                      backgroundColor: absenceType === "COLLECTIVE" ? Colors.black : Colors.gray,
                      justifyContent: "center",
                      borderColor: Colors.black + "9A",
                      borderRadius: 24,
                      columnGap: 8,
                    }}
                  >
                    {absenceType === "COLLECTIVE" && (
                      <Animated.View entering={ZoomIn.springify().duration(200)}>
                        <TickCircle variant="Bold" size={18} color={absenceType === "COLLECTIVE" ? Colors.white : Colors.primary} />
                      </Animated.View>
                    )}
                    <Text style={{ color: absenceType === "COLLECTIVE" ? Colors.white : Colors.black, fontFamily: "medium" }}>Collective</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => toggleAbsenceType("INDIVIDUAL")}
                    style={{
                      flex: 1,
                      paddingVertical: 20,
                      marginTop: 8,
                      flexDirection: "row",
                      alignItems: "center",
                      backgroundColor: absenceType === "INDIVIDUAL" ? Colors.black : Colors.gray,
                      justifyContent: "center",
                      borderColor: Colors.black + "9A",
                      borderRadius: 24,
                      columnGap: 8,
                    }}
                  >
                    {absenceType === "INDIVIDUAL" && (
                      <Animated.View entering={ZoomIn.springify().duration(200)}>
                        <TickCircle variant="Bold" size={18} color={absenceType === "INDIVIDUAL" ? Colors.white : Colors.primary} />
                      </Animated.View>
                    )}
                    <Text style={{ color: absenceType === "INDIVIDUAL" ? Colors.white : Colors.black, fontFamily: "medium" }}>Individual</Text>
                  </Pressable>
                </View>
              )}
              <View style={{ marginVertical: 10 }} />
              <DateTimePicker
                weekDaysContainerStyle={{ borderColor: "transparent" }}
                todayTextStyle={{ color: Colors.primary }}
                todayContainerStyle={{ borderWidth: 0 }}
                weekDaysTextStyle={{ fontFamily: "medium", color: Colors.black + "9A", textTransform: "capitalize" }}
                dayContainerStyle={{ borderRadius: "50%", width: 40, height: 40 }}
                locale="mk"
                firstDayOfWeek={1}
                minDate={moment().format("YYYY-MM-DD")}
                selectedItemColor={Colors.black}
                selectedTextStyle={{ fontFamily: "medium", color: Colors.white }}
                headerTextStyle={{ fontFamily: "medium", fontSize: 18, color: Colors.black }}
                calendarTextStyle={{ fontFamily: "medium", color: Colors.black }}
                headerButtonsPosition="right"
                mode="range"
                buttonNextIcon={nextIcon}
                buttonPrevIcon={prevIcon}
                startDate={startDate}
                endDate={endDate}
                onChange={handleDateChange}
              />
              <View style={{ marginVertical: 14, flexDirection: "row", alignItems: "center", columnGap: 10 }}>
                <View style={{ padding: 14, flex: 1, borderRadius: 18, backgroundColor: Colors.gray }}>
                  <Text style={{ fontFamily: "semiBold", fontSize: 11, color: Colors.black + "9A" }}>START DATE</Text>
                  <Text style={{ fontFamily: "medium", color: Colors.black }}>{formattedStartDate}</Text>
                </View>
                <View style={{ padding: 14, flex: 1, borderRadius: 18, backgroundColor: Colors.gray }}>
                  <Text style={{ fontFamily: "semiBold", fontSize: 11, color: Colors.black + "9A" }}>END DATE</Text>
                  <Text style={{ fontFamily: "medium", color: Colors.black }}>{formattedEndDate}</Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
      <SafeAreaView style={{ backgroundColor: Colors.white }} />
    </View>
  );
};

export default React.memo(Page);