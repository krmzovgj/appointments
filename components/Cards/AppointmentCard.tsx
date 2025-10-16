import { AppointmentStatus, PersonRole } from "@/app/data/models";
import { getDayOfWeek } from "@/utils";
import { router } from "expo-router";
import {
  Calendar,
  ExportCircle,
  RecordCircle,
  TickCircle,
  Timer,
} from "iconsax-react-native";
import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { Pressable } from "react-native";
import dayjs from "dayjs";
import "dayjs/locale/en"; // Import Macedonian locale
import Colors from "@/app/constants/Colors";
import { ProfilePicture } from "../ProfilePicture";
import { useAuth } from "@/app/AuthContext";

const AppointmentCard = ({ appointment }: { appointment: any }) => {
  const { id, date, status } = appointment;

  const { person } = useAuth();
  const routeToDetails = () => {
    router.push({
      pathname: "/appointment",
      params: {
        id,
      },
    } as any);
  };

  const screenWidth = Dimensions.get("window").width;

  const getStatusName = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.APPROVED:
        return "APPROVED";
      case AppointmentStatus.CANCELLED:
        return "CANCELLED";
      case AppointmentStatus.DECLINED:
        return "DECLINED";
      case AppointmentStatus.CREATED:
        return "CREATED";
      case AppointmentStatus.FINISHED:
        return "FINISHED";
    }
  };

  const statusBg = (() => {
    switch (status) {
      case AppointmentStatus.APPROVED:
        return Colors.approved; // Green with 15% opacity
      case AppointmentStatus.CREATED:
        return Colors.created; // Orange with 15% opacity
      case AppointmentStatus.DECLINED:
      case AppointmentStatus.CANCELLED:
        return Colors.cancel; // Red with 15% opacity
      default:
        return "transparent"; // Default to transparent if no status matches
    }
  })();

  return (
    <View style={{ width: screenWidth * 0.92 }}>
      <Pressable onPress={routeToDetails}>
        <View style={styles.cardContainer}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingRight: 10,
              flex: 1,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                columnGap: 16,
                paddingRight: 10,
                flex: 1,
              }}
            >
              {appointment?.customer ? (
                <>
                  {person?.role === PersonRole.CUSTOMER ? (
                    <ProfilePicture
                      customWidth={50}
                      customHeight={50}
                      employeeColor={appointment?.employee?.profileColor}
                      firstName={appointment?.employee?.firstName}
                      customFontSize={20}
                      imageUrl={appointment?.employee?.imageUrl}
                      borderColor={Colors.gray}
                    />
                  ) : (
                    <ProfilePicture
                      customWidth={50}
                      customHeight={50}
                      customerColor={appointment?.customer?.profileColor}
                      firstName={appointment?.customer?.firstName}
                      customFontSize={20}
                      imageUrl={appointment?.customer.imageUrl}
                      borderColor={Colors.gray}
                    />
                  )}
                </>
              ) : (
                <ProfilePicture
                  customWidth={50}
                  customHeight={50}
                  firstName={appointment?.customerName}
                  customFontSize={20}
                  borderColor={Colors.gray}
                />
              )}

              <View style={{ flex: 1 }}>
                {person?.role === PersonRole.CUSTOMER ? (
                  <Text
                    style={{
                      fontFamily: "medium",
                      fontSize: 17,
                      color: Colors.black,
                    }}
                  >
                    {appointment?.employee?.firstName}{" "}
                    {appointment?.employee?.lastName}
                  </Text>
                ) : (
                  <>
                    {appointment?.customerName ? (
                      <Text
                        style={{
                          fontFamily: "medium",
                          fontSize: 17,
                          color: Colors.black,
                        }}
                      >
                        {appointment?.customerName}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          fontFamily: "medium",
                          fontSize: 17,
                          color: Colors.black,
                        }}
                      >
                        {appointment?.customer?.firstName}{" "}
                        {appointment?.custom?.lastName}
                      </Text>
                    )}
                  </>
                )}

                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: 2,
                    columnGap: 8,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "medium",
                      color: Colors.black + "9A",
                      fontSize: 16,
                    }}
                  >
                    {appointment?.startTime}
                  </Text>
                  <RecordCircle
                    variant="Bulk"
                    size={8}
                    color={Colors.primary}
                  />

                  <Text
                    style={{
                      fontFamily: "medium",
                      color: Colors.black + "9A",
                      fontSize: 15,
                    }}
                  >
                    {formatDateWithMonth(date)}
                  </Text>
                </View>
              </View>
            </View>

            <ExportCircle variant="TwoTone" size={26} color={Colors.black} />
          </View>

          <View
            style={{
              marginTop: 22,
              flexDirection: "row-reverse",
              alignItems: "flex-end",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{
                padding: 14,
                backgroundColor: Colors.white,
                borderRadius: 50,
                columnGap: 6,
                flexDirection: "row-reverse",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: "medium",
                  color: Colors.black,
                }}
              >
                {getDayOfWeek(appointment?.date)}
              </Text>
              <Calendar variant="TwoTone" size={18} color={Colors.black} />
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                columnGap: 4,
                padding: 14,
                borderRadius: 50,
                backgroundColor: statusBg + "1A",
              }}
            >
              <View style={[styles.exportCircleContainer]}>
                {status === AppointmentStatus.APPROVED && (
                  <TickCircle
                    variant="Bulk"
                    color={Colors.approved}
                    size={18}
                  />
                )}

                {status === AppointmentStatus.CREATED && (
                  <Timer variant="Bulk" size={18} color={Colors.created} />
                )}
              </View>

              <Text
                style={{
                  fontFamily: "medium",
                  textTransform: "capitalize",
                  fontSize: 13,
                  color: statusBg,
                }}
              >
                {getStatusName(appointment?.status)}
              </Text>
            </View>
          </View>
        </View>
      </Pressable>
    </View>
  );
};

export default React.memo(AppointmentCard);

export const formatDateWithMonth = (date: string) => {
  // Set the locale to Macedonian and format the date
  return dayjs(date)
    .locale("en")
    .format("D MMM")
    .replace(/(?:^|\s)\S/g, (match) => match.toUpperCase());
};

const styles = StyleSheet.create({
  cardContainer: {
    padding: 18,
    borderRadius: 32,
    backgroundColor: Colors.gray,
  },
  timeContainer: {
    position: "relative",
  },
  clockContainer: {
    padding: 18,
    borderRadius: 50,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  timeText: {
    color: Colors.black,
    fontFamily: "regular",
    fontSize: 48,
  },
  timeSuffix: {
    fontFamily: "medium",
    fontSize: 20,
    color: Colors.black + "8A",
  },
  exportCircleContainer: {
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  dateContainer: {
    marginTop: 8,
    flex: 1,

    flexDirection: "row",
    alignItems: "center",
  },
  dateInfoContainer: {
    width: "100%",
    columnGap: 6,
    padding: 18,
    borderRadius: 20,
    backgroundColor: Colors.white,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  dateText: {
    fontFamily: "medium",
    fontSize: 16,
    color: Colors.black,
  },
});
