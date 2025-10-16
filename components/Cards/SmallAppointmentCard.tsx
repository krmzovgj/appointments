import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import { Appointment, AppointmentStatus, PersonRole } from "@/app/data/models";
import { router } from "expo-router";
import {
  Award,
  Calendar,
  Clock,
  TickCircle,
  Timer
} from "iconsax-react-native";
import React, { useCallback } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { ProfilePicture } from "../ProfilePicture";
import AppointmentSwipeableRow from "../SwipeableRow/AppointmentSwipeable";
import { formatDateWithMonth } from "./AppointmentCard";

const MemoizedProfilePicture = React.memo(ProfilePicture);

const AppointmentCard = ({
  appointment,
  statuses,
  updateAppointmentStatus,
}: {
  appointment: Appointment;
  statuses: AppointmentStatus[],
  updateAppointmentStatus?: (newStatus: AppointmentStatus, id: string, statuses: AppointmentStatus[]) => void;
}) => {
  const { id, customer, date, startTime, employee, status, customerName } =
    appointment;

  const { person } = useAuth();
  const routeToDetails = useCallback(() => {
    router.push({
      pathname: "/appointment",
      params: { id },
    } as any);
  }, [id]);

  const confirmCancellation = useCallback(() => {
    const message =
      person?.role === PersonRole.CUSTOMER
        ? "Are you sure you want to cancel your appointment?"
        : "Are you sure you want to decline the appointment?";
    Alert.alert("Appointment", message, [
      { text: "No", style: "default" },
      {
        text: person?.role === PersonRole.CUSTOMER ? "Cancel" : "Decline",
        style: "destructive",
        onPress: () =>
          updateAppointmentStatus?.(
            person?.role === PersonRole.CUSTOMER
              ? AppointmentStatus.CANCELLED
              : AppointmentStatus.DECLINED,
            id,
            statuses
          ),
      },
    ]);
  }, [person?.role, updateAppointmentStatus, id]);

  const renderProfilePicture = useCallback(() => {
    if (!customer && person?.role !== PersonRole.CUSTOMER) {
      return (
        <MemoizedProfilePicture
          customFontSize={17}
          customHeight={48}
          customWidth={48}
          firstName={customerName}
          borderColor={Colors.gray}
        />
      );
    }
    return person?.role === PersonRole.CUSTOMER ? (
      <ProfilePicture
        customFontSize={17}
        customHeight={48}
        customWidth={48}
        customerColor={employee?.profileColor}
        firstName={employee?.firstName}
        borderColor={Colors.gray}
        imageUrl={employee?.imageUrl}
      />
    ) : (
      <ProfilePicture
        customFontSize={17}
        customHeight={48}
        customWidth={48}
        customerColor={customer?.profileColor}
        firstName={customer?.firstName}
        imageUrl={customer?.imageUrl}
        borderColor={Colors.gray}
      />
    );
  }, [customer, customerName, employee, person?.role]);

  const renderName = useCallback(() => {
    if (person?.role === PersonRole.CUSTOMER) {
      return `${employee?.firstName} ${employee?.lastName}`;
    }
    return !customer
      ? customerName
      : `${customer?.firstName} ${customer?.lastName}`;
  }, [customer, customerName, employee, person?.role]);

  const renderStatusIcon = useCallback(() => {
    switch (status) {
      case AppointmentStatus.CREATED:
        return <Timer variant="Bulk" size={18} color={Colors.created} />;
      case AppointmentStatus.APPROVED:
        return <TickCircle variant="Bulk" size={18} color={Colors.approved} />;
      case AppointmentStatus.FINISHED:
        return <Award variant="Bulk" size={18} color={Colors.finished} />;
      default:
        return null;
    }
  }, [status]);

  const handleApprove = useCallback(() => {
    updateAppointmentStatus?.(AppointmentStatus.APPROVED, id, statuses);
  }, [updateAppointmentStatus, id]);

  return (
    <AppointmentSwipeableRow
      isApproved={status === AppointmentStatus.APPROVED}
      isFinished={status === AppointmentStatus.FINISHED}
      person={person}
      onApprove={
        person?.role !== PersonRole.CUSTOMER ? handleApprove : undefined
      }
      onDecline={confirmCancellation}
    >
      <Pressable onPress={routeToDetails}>
        <View style={styles.container}>
          {renderProfilePicture()}
          <View style={styles.contentWrapper}>
            <View>
              <Text style={styles.nameText}>{renderName()}</Text>
              <View style={styles.infoRow}>
                <View style={styles.timeContainer}>
                  <Clock size={16} variant="Bold" color={Colors.black} />
                  <Text style={styles.timeText}>{startTime}</Text>
                </View>
                <Text style={styles.separator}>·</Text>
                <View style={styles.dateContainer}>
                  <Calendar size={16} variant="Bold" color={Colors.black} />
                  <Text style={styles.dateText}>
                    {formatDateWithMonth(date)}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.statusContainer}>{renderStatusIcon()}</View>
          </View>
        </View>
      </Pressable>
    </AppointmentSwipeableRow>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    backgroundColor: Colors.white,
    paddingVertical: 18,
  },
  contentWrapper: {
    flex: 1,
    marginLeft: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  nameText: {
    fontFamily: "medium",
    fontSize: 17,
    textTransform: "capitalize",
    color: Colors.black,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
    columnGap: 8,
  },
  timeContainer: { flexDirection: "row", alignItems: "center" },
  timeText: {
    fontFamily: "medium",
    color: `${Colors.black}9A`,
    marginLeft: 4,
  },
  dateContainer: { flexDirection: "row", alignItems: "center" },
  dateText: {
    fontFamily: "medium",
    color: `${Colors.black}9A`,
    marginLeft: 4,
  },
  separator: {
    fontSize: 18,
    fontFamily: "bold",
    color: Colors.black,
  },
  statusContainer: { flexDirection: "row", alignItems: "center" },
});

export default AppointmentCard;
