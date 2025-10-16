import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import { AppointmentStatus, PersonRole } from "@/app/data/models";
import { useAppointments } from "@/app/hooks/useAppointments";
import { useEmployees } from "@/app/hooks/useEmployees";
import { useStores } from "@/app/hooks/useStores";
import ManagerSheet from "@/components/BottomSheet/ManagerSheet";
import ActionButtons from "@/components/Screens/Home/ActionButtons";
import Employees from "@/components/Screens/Home/Employees";
import Greeting from "@/components/Screens/Home/Greeting";
import UpcomingAppointments from "@/components/Screens/Home/UpcomingAppointments";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import { router, Stack } from "expo-router";
import { AddCircle, Category, NotificationBing } from "iconsax-react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Pressable,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import * as Haptics from 'expo-haptics'

const Home = () => {
  const { person, authData } = useAuth();

  const { employees, fetchEmployees } = useEmployees();
  const { stores, loadingStores, error, fetchStores } = useStores(
    authData?.accessToken!
  );

  const [loadingEmployees, setloadingEmployees] = useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const managerSheet = useRef<BottomSheet>(null);
  const { appointments, fetchAppointments } = useAppointments();

  useEffect(() => {
    if (authData?.accessToken) {
      handleRefresh();
    }
  }, [authData?.accessToken]);

  useEffect(() => {
    if (stores.length > 0 && authData?.accessToken && !loadingStores) {
      fetchEmployees(authData.accessToken, stores[0]?.id, true).finally(() =>
        setloadingEmployees(false)
      );
    }
  }, [stores]);

  const handleRefresh = useCallback(() => {
    if (!authData?.accessToken) return;

    setRefreshing(true);
    try {
      fetchStores();
      fetchAppointments(0, 3, "", [
        AppointmentStatus.APPROVED,
        AppointmentStatus.CREATED,
      ]);
    } catch (error) {
    } finally {
      setRefreshing(false);
    }
  }, [authData?.accessToken, fetchStores, stores, fetchAppointments]);

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerShadowVisible: false,
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors.white,
          },
          contentStyle: {
            paddingHorizontal: 16,
          },
          headerTitleStyle: {
            color: Colors.black,
            fontFamily: "medium",
          },
          headerLeft: () => (
            <Pressable
              style={{ marginLeft: 16 }}
              onPress={() => router.push("/notifications")}
            >
              <NotificationBing
                variant="Linear"
                size={24}
                color={Colors.black}
              />
            </Pressable>
          ),
          headerRight: () => (
            <View
              style={{
                marginRight: 16,
                flexDirection: "row",
                alignItems: "center",
                columnGap: 12,
              }}
            >
              {person?.role === PersonRole.MANAGER && (
                <Pressable onPress={() => managerSheet.current?.expand()}>
                  <Category variant="Linear" color={Colors.black} size={24} />
                </Pressable>
              )}

              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push("/select-employee");
                }}
              >
                <AddCircle variant="Bold" size={27} color={Colors.primary} />
              </Pressable>
            </View>
          ),
        }}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            tintColor={Colors.black}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        }
      >
        <Greeting person={person} />
        <UpcomingAppointments
          stores={stores}
          appointments={appointments!}
          person={person}
        />
        <ActionButtons stores={stores} />
        <Employees
          loading={loadingEmployees}
          employees={employees}
          stores={stores}
        />
      </ScrollView>

      <Portal>
        {person?.role === PersonRole.MANAGER && (
          <ManagerSheet
            handleRoute={() => managerSheet?.current?.close()}
            managerSheet={managerSheet}
          />
        )}
      </Portal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
    backgroundColor: Colors.white,
  },
});

export default React.memo(Home);
