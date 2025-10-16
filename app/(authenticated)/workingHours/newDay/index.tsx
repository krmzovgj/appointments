import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { handleBack } from "@/utils";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { MinusCirlce, TickCircle } from "iconsax-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  Platform,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const Page = () => {
  const { edit, day, startTime, endTime, isWorking } =
    useLocalSearchParams<any>();

  const isWorkingBoolean = isWorking === "true";
  const [loading, setloading] = useState(false);

  const { authData, currentEmployee } = useAuth();
  const [customStartTime, setCustomStartTime] = useState("");
  const [customEndTime, setCustomEndTime] = useState("");
  const [isWorkingDay, setisWorkingDay] = useState(true);

  const toggleSwitch = () => {
    setisWorkingDay((prevState) => !prevState); // Toggle between true and false
  };

  useEffect(() => {
    if (edit == "true") {
      setCustomStartTime(startTime);
      setCustomEndTime(endTime);
      setisWorkingDay(isWorkingBoolean);
    }
  }, [edit]);

  const generateRequest = () => {
    const request = [];

    // Add standard working hours if provided
    if (startTime && endTime) {
      request.push({
        day: "DEFAULT", // Default applies to all unspecified days
        openingHour: startTime,
        closingHour: endTime,
        isWorkingDay: true,
      });
    }

    // Add custom day if specified
    if (day) {
      request.push({
        day: day,
        openingHour: isWorkingDay ? customStartTime : null, // Only set times if working day
        closingHour: isWorkingDay ? customEndTime : null,
        isWorkingDay,
      });
    }

    return request;
  };

  const addWeekSchedule = async () => {
    setloading(true);
    try {
      const requestBody = generateRequest();
      const response = await fetch(
        `${Urls.backend}/tenant/${currentEmployee?.store.tenant.id}/schedule`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authData?.accessToken}`,
            "TENANT-ID": TenantConfig.tenantId,
          },
          body: JSON.stringify(requestBody),
        }
      );

      if (response.ok) {
        setCustomStartTime("");
        setCustomEndTime("");
      }
    } catch (error) {
    } finally {
      router.back();
      setloading(false);
    }
  };

  const formatTimeInput = (value: string, setTime: (val: string) => void) => {
    // Remove all non-numeric characters
    value = value.replace(/[^0-9]/g, "");

    // Restrict input length to 4 digits (HHMM)
    if (value.length > 4) {
      value = value?.slice(0, 4);
    }

    // Format with ":" (HH:MM)
    if (value.length > 2) {
      value = `${value?.slice(0, 2)}:${value?.slice(2)}`;
    }

    // Update state
    setTime(value);
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.white }}>
      <Stack.Screen
        options={{
          headerShadowVisible: false,
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors.white,
          },
          headerTitleStyle: {
            fontFamily: "medium",
            color: Colors.black,
          },
          title: day,
          headerLeft: () => (
            <TouchableOpacity onPress={() => handleBack()}>
              <Text style={{ fontFamily: "medium", color: Colors.black }}>
                Cancel
              </Text>
            </TouchableOpacity>
          ),
          headerRight: () => (
            <>
              {loading ? (
                <ActivityIndicator size="small" color={Colors.black} />
              ) : (
                <TouchableOpacity onPress={addWeekSchedule}>
                  <Text style={{ fontFamily: "medium", color: Colors.primary }}>
                    {edit ? "Save" : "Add"}
                  </Text>
                </TouchableOpacity>
              )}
            </>
          ),
        }}
      />

      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={{ flex: 1, paddingHorizontal: 16 }}>
          {isWorkingDay && (
            <View style={{}}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <TextInput
                  autoFocus={true}
                  selectionColor={Colors.black + "8A"}
                  value={customStartTime.slice(0, 5)}
                  style={[styles.textInput, { flex: 1 }]}
                  onChangeText={(text) =>
                    formatTimeInput(text, setCustomStartTime)
                  }
                  placeholder={`Opening Hour HH:MM`}
                  placeholderTextColor={Colors.black + "9A"}
                  keyboardType="numeric"
                />
                <Text
                  style={{
                    position: "absolute",
                    right: 20,
                    fontSize: 12,
                    fontFamily: "medium",
                    color: Colors.black + "9A",
                  }}
                >
                  START
                </Text>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <TextInput
                  selectionColor={Colors.black + "8A"}
                  value={customEndTime.slice(0, 5)}
                  style={[styles.textInput, { flex: 1 }]}
                  onChangeText={(text) =>
                    formatTimeInput(text, setCustomEndTime)
                  }
                  placeholder={`Closing Hour HH:MM`}
                  placeholderTextColor={Colors.black + "9A"}
                  keyboardType="numeric"
                />
                <Text
                  style={{
                    position: "absolute",
                    right: 20,
                    fontSize: 12,
                    fontFamily: "medium",
                    color: Colors.black + "9A",
                  }}
                >
                  END
                </Text>
              </View>
            </View>
          )}

          <View
            style={{
              marginTop: 8,
              padding: 14,
              borderRadius: 24,
              backgroundColor: Colors.gray,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 50,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: Colors.black,
                }}
              >
                {isWorkingDay ? (
                  <TickCircle
                    variant="Linear"
                    size={20}
                    color={Colors.primary}
                  />
                ) : (
                  <MinusCirlce
                    variant="Linear"
                    size={20}
                    color={Colors.cancel}
                  />
                )}
              </View>

              <View
                style={{
                  marginLeft: 18,
                }}
              >
                <Text
                  style={{
                    fontFamily: "medium",
                    color: Colors.black + "9A",
                    marginBottom: 3,
                    textTransform: "capitalize",
                    fontSize: 13,
                  }}
                >
                  Status
                </Text>
                <Text
                  style={{
                    fontFamily: "medium",
                    color: Colors.black,
                  }}
                >
                  {isWorkingDay ? "Working day" : "Non-working day"}
                </Text>
              </View>
            </View>

            <Switch
              value={isWorkingDay} // Use `isWorkingDay` directly
              onValueChange={toggleSwitch} // Call `toggleSwitch` on change
              trackColor={{ false: Colors.black, true: Colors.primary }}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default React.memo(Page);

const styles = StyleSheet.create({
  textInput: {
    backgroundColor: Colors.gray,
    color: Colors.black,
    fontFamily: "medium",
    paddingVertical: Platform.OS === "android" ? 18 : 22,
    borderRadius: 24,
    marginTop: 4,
    paddingHorizontal: 18,
  },
});
