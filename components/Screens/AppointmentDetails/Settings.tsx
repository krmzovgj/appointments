// components/Appointment/AppointmentBottomSheet.tsx
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import {
  Appointment,
  AppointmentStatus,
  AuthData,
  Person,
  PersonRole,
} from "@/app/data/models";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import globlaStyle from "@/globlaStyle";
import { makeCall } from "@/utils";
import BottomSheet from "@gorhom/bottom-sheet";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import {
  ArrowRight,
  CallCalling,
  CloseCircle,
  TickCircle,
} from "iconsax-react-native";
import React, { forwardRef } from "react";
import { Alert, Pressable, Text, View } from "react-native";

interface AppointmentBottomSheetProps {
  appointment?: Appointment;
  person: Person | null;
  authData: AuthData | null;
}

const AppointmentBottomSheet = forwardRef<
  BottomSheet,
  AppointmentBottomSheetProps
>(({ appointment, person, authData }, ref) => {
  const isValidDateTime =
    appointment?.date &&
    appointment?.startTime &&
    !isNaN(
      new Date(`${appointment?.date}T${appointment?.startTime}`).getTime()
    );

  const currentDateTime = new Date();
  const appointmentDateTime = isValidDateTime
    ? new Date(`${appointment?.date}T${appointment?.startTime}`)
    : null;

  const oneHourInMs = 60 * 60 * 1000;
  const timeDifference = appointmentDateTime
    ? appointmentDateTime.getTime() - currentDateTime.getTime()
    : Infinity;

  const canCancel = timeDifference > oneHourInMs;

  const updateAppointmentStatus = async (status: AppointmentStatus) => {
    try {
      const response = await fetch(
        `${Urls.backend}/appointment?appointmentId=${appointment?.id}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${authData?.accessToken}`,
            "Content-Type": "application/json",
            "Tenant-Id": TenantConfig.tenantId,
          },
          body: JSON.stringify({ status }),
        }
      );
      if (response.ok) {
        Haptics.impactAsync();
        // @ts-ignore
        ref.current?.close();
        setTimeout(() => router.back(), 400);
      }
    } catch (error) {}
  };

  const confirmCancellation = () => {
    Alert.alert(
      "Appointment",
      `Are you sure you want to ${person?.role === PersonRole.CUSTOMER ? "cancel" : "decline"} the appointment?`,
      [
        { text: "No", style: "default" },
        {
          text: `${person?.role === PersonRole.CUSTOMER ? "Cancel" : "Decline"}`,
          style: "destructive",
          onPress: async () => {
            updateAppointmentStatus(
              person?.role === PersonRole.CUSTOMER
                ? AppointmentStatus.CANCELLED
                : AppointmentStatus.DECLINED
            );
          },
        },
      ]
    );
  };

  return (
    <ReusableBottomSheet
      detached={true}
      ref={ref}
      customPadding={0}
      snapPoints={[person?.role === PersonRole.CUSTOMER ? "31%" : "40%"]}
      backdropPressBehavior="close"
    >
      <View style={{ flex: 1 }}>
        <View style={globlaStyle.bottomSheetTitle}>
          <Text style={{ fontFamily: "medium", color: Colors.black }}>
            Appointment
          </Text>
        </View>
        <Pressable
          style={{ flex: 1 }}
          onPress={() =>
            makeCall(
              person?.role === PersonRole.CUSTOMER
                ? appointment?.employee?.mobilePhone
                : appointment?.customer?.mobilePhone
            )
          }
        >
          <View style={[globlaStyle.bottomSheetActionContainer]}>
            <View style={globlaStyle.bottomSheetIcon}>
              <CallCalling size={20} variant="Bulk" color={Colors.black} />
            </View>
            <View style={globlaStyle.bottomSheetItemText}>
              <Text
                style={{
                  marginLeft: 16,
                  fontFamily: "medium",
                  color: Colors.black,
                }}
              >
                Call{" "}
                {person?.role === PersonRole.CUSTOMER ? (
                  <Text style={{ fontFamily: "semiBold" }}>
                    {appointment?.employee.firstName}
                  </Text>
                ) : (
                  <>
                    {appointment?.customer ? (
                      <Text style={{ fontFamily: "semiBold" }}>
                        {appointment?.customer?.firstName}
                      </Text>
                    ) : (
                      <Text style={{ fontFamily: "semiBold" }}>
                        {appointment?.customerName}
                      </Text>
                    )}
                  </>
                )}
              </Text>
              <ArrowRight variant="TwoTone" color={Colors.black} size={16} />
            </View>
          </View>
        </Pressable>
        <View
          style={{
            width: "100%",
            height: 1,
            backgroundColor: Colors.black + "0A",
          }}
        ></View>
        {person?.role === PersonRole.CUSTOMER ? null : (
          <Pressable
            style={{ flex: 1 }}
            onPress={() => updateAppointmentStatus(AppointmentStatus.APPROVED)}
            disabled={
              appointment?.status === AppointmentStatus.APPROVED ||
              appointment?.status === AppointmentStatus.CANCELLED ||
              appointment?.status === AppointmentStatus.DECLINED ||
              appointment?.status === AppointmentStatus.FINISHED
            }
          >
            <View
              style={[
                globlaStyle.bottomSheetActionContainer,
                {
                  opacity:
                    appointment?.status === AppointmentStatus.APPROVED ||
                    appointment?.status === AppointmentStatus.CANCELLED ||
                    appointment?.status === AppointmentStatus.DECLINED ||
                    appointment?.status === AppointmentStatus.FINISHED
                      ? 0.5
                      : 1,
                },
              ]}
            >
              <View style={globlaStyle.bottomSheetIcon}>
                <TickCircle size={20} variant="Bulk" color={Colors.approved} />
              </View>
              <View style={globlaStyle.bottomSheetItemText}>
                <Text
                  style={{
                    marginLeft: 16,
                    fontFamily: "medium",
                    color: Colors.black,
                  }}
                >
                  Approve Appointment
                </Text>
                <ArrowRight variant="TwoTone" color={Colors.black} size={16} />
              </View>
            </View>
          </Pressable>
        )}
        <View
          style={{
            width: "100%",
            height: 1,
            backgroundColor: Colors.black + "0A",
          }}
        ></View>
        <View style={{ width: "100%" }}></View>
        <Pressable
          style={{ flex: 1 }}
          disabled={
            appointment?.status === AppointmentStatus.CANCELLED ||
            appointment?.status === AppointmentStatus.DECLINED ||
            appointment?.status === AppointmentStatus.FINISHED ||
            !canCancel
          }
          onPress={confirmCancellation}
        >
          <View
            style={[
              globlaStyle.bottomSheetActionContainer,
              {
                opacity:
                  appointment?.status === AppointmentStatus.DECLINED ||
                  appointment?.status === AppointmentStatus.CANCELLED ||
                  appointment?.status === AppointmentStatus.FINISHED ||
                  !canCancel
                    ? 0.5
                    : 1,
              },
            ]}
          >
            <View style={globlaStyle.bottomSheetIcon}>
              <CloseCircle size={20} variant="Bulk" color={"red"} />
            </View>
            <View style={globlaStyle.bottomSheetItemText}>
              <Text
                style={{
                  marginLeft: 16,
                  fontFamily: "medium",
                  color: Colors.black,
                }}
              >
                {person?.role === PersonRole.CUSTOMER
                  ? "Cancel Appointment"
                  : "Decline Appointment"}
              </Text>
              <ArrowRight variant="TwoTone" color={Colors.black} size={16} />
            </View>
          </View>
        </Pressable>
      </View>
    </ReusableBottomSheet>
  );
});

export default React.memo(AppointmentBottomSheet);
