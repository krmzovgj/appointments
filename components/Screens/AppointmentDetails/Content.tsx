// components/Appointment/AppointmentContent.tsx
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Appointment, AuthData, Person, Service } from "@/app/data/models";
import React, { useEffect, useState } from "react";
import { RefreshControl, ScrollView, View } from "react-native";
import AppointmentCountdown from "./Countdownt";
import AppointmentDetails from "./Details";

interface AppointmentContentProps {
  person: Person | null;
  authData: AuthData | null;
  fetchAppointmentById: () => void;
  services: Service[];
  appointment: Appointment | null;
  loading: boolean;
  refreshing: boolean;
  onOpenProfileSheet: () => void;
}

const AppointmentContent: React.FC<AppointmentContentProps> = ({
  appointment,
  services,
  fetchAppointmentById,
  loading,
  refreshing,
  person,
  authData,
  onOpenProfileSheet,
}) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={fetchAppointmentById}
          tintColor={Colors.black}
        />
      }
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "space-between",
      }}
      style={{
        padding: 16,
        display: "flex",
        flexDirection: "column",
        backgroundColor: Colors.white,
      }}
    >
      <View style={{ flex: 1 }}>
        <AppointmentDetails
          appointment={appointment}
          services={services}
          loading={loading}
          person={person}
          onOpenProfileSheet={onOpenProfileSheet}
        />
      </View>
      <AppointmentCountdown appointment={appointment} />
    </ScrollView>
  );
};

export default AppointmentContent;
