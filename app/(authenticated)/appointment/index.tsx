import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Appointment, PersonRole, Service } from "@/app/data/models";
import ProfileSheet, {
  ProfileSheetRef,
} from "@/components/BottomSheet/ProfileSheet";
import AppointmentContent from "@/components/Screens/AppointmentDetails/Content";
import AppointmentBottomSheet from "@/components/Screens/AppointmentDetails/Settings";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { ArrowLeft, Setting2 } from "iconsax-react-native";
import React, { useEffect, useRef, useState } from "react";
import { SafeAreaView, TouchableOpacity, View } from "react-native";

const Page = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [refreshing] = useState(false);

  const bottomSheetRef = useRef<BottomSheet>(null);
  const profileSheetRef = useRef<ProfileSheetRef>(null);
  const { person, authData } = useAuth();

  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [loadingAppointment, setLoadingAppointment] = useState(true);

  const handleOpenProfileSheet = () => {
    if (person?.role === PersonRole.CUSTOMER) {
      profileSheetRef.current?.openProfileSheet(
        undefined,
        appointment?.employee?.id
      );
    } else {
      profileSheetRef.current?.openProfileSheet(
        appointment?.customer?.id,
        undefined
      );
    }
  };

  const fetchAppointmentById = async () => {
    try {
      const response = await fetch(
        `${Urls.backend}/appointment?appointmentId=${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authData?.accessToken}`,
            "Tenant-Id": TenantConfig.tenantId,
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setAppointment(data);
      }
    } catch (error) {
    } finally {
      setLoadingAppointment(false);
    }
  };

  const fetchServices = async () => {
    try {
      const response = await fetch(
        `${Urls.backend}/services?employeeId=${appointment?.employee.id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authData?.accessToken}`,
            "Tenant-Id": TenantConfig.tenantId,
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setServices(data.elements);
      }
    } catch (error) {}
  };

  useEffect(() => {
    if (!appointment) {
      fetchAppointmentById();
    }
    if (appointment?.employee?.id) {
      fetchServices();
    }
  }, [authData?.accessToken, id, appointment]);

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen
        options={{
          title: "Details",
          headerStyle: {
            backgroundColor: Colors.white,
          },
          headerTitleStyle: {
            color: Colors.black,
            fontFamily: "medium",
          },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <ArrowLeft variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity
              onPress={() => {
                bottomSheetRef.current?.expand();
                Haptics.selectionAsync();
              }}
            >
              <Setting2 variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={{ flex: 1, backgroundColor: Colors.gray }}>
        <AppointmentContent
          services={services}
          appointment={appointment}
          fetchAppointmentById={fetchAppointmentById}
          loading={loadingAppointment}
          refreshing={refreshing}
          person={person}
          authData={authData}
          onOpenProfileSheet={handleOpenProfileSheet}
        />
      </View>

      <Portal>
        <AppointmentBottomSheet
          ref={bottomSheetRef}
          appointment={appointment!}
          person={person}
          authData={authData}
        />
        <ProfileSheet ref={profileSheetRef} />
      </Portal>
      <SafeAreaView style={{ backgroundColor: Colors.white }}></SafeAreaView>
    </View>
  );
};

export default React.memo(Page);
