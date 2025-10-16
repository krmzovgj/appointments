import Colors from "@/app/constants/Colors";
import { AppointmentStatus } from "@/app/data/models";
import { useAppointments } from "@/app/hooks/useAppointments";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import { AppointmentsList } from "@/components/Screens/Appointments/AppointmentsList";
import { EmptyList } from "@/components/Screens/Appointments/EmptyList";
import HorizontalScrollCalendar from "@/components/Screens/Appointments/HorizontalCalendar";
import { StatusFilterSheet } from "@/components/Screens/Appointments/StatusFilter";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import * as Haptics from "expo-haptics";
import { router, Stack } from "expo-router";
import { Filter, NotificationBing } from "iconsax-react-native";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

// Memoized Header Components
const HeaderLeft = React.memo(() => (
  <Pressable
    style={{ marginLeft: 16 }}
    onPress={() => router.push("/notifications")}
  >
    <NotificationBing variant="Linear" size={24} color={Colors.black} />
  </Pressable>
));

const HeaderTitle = React.memo(
  ({ totalElements }: { totalElements: number }) => (
    <Text style={{ fontFamily: "medium", fontSize: 16, color: Colors.black }}>
      Appointments{" "}
      {totalElements > 0 && (
        <Text style={{ color: Colors.primary }}>{totalElements}</Text>
      )}
    </Text>
  )
);

const Page = () => {
  const [selectedDate, setSelectedDate] = React.useState<string | null>(null);
  const [tempStatuses, setTempStatuses] = React.useState<AppointmentStatus[]>(
    []
  );
  const [selectedStatuses, setSelectedStatuses] = React.useState<
    AppointmentStatus[]
  >([]);

  const filterSheetRef = useRef<BottomSheet>(null);

  const {
    appointments,
    loading,
    loadingMore,
    statusLoading,
    refreshAppointments,
    updateAppointmentStatus,
    loadMoreAppointments,
  } = useAppointments();

  // Memoized default statuses
  const defaultStatuses = useMemo(
    () => [AppointmentStatus.APPROVED, AppointmentStatus.CREATED],
    []
  );

  // Initial fetch
  useEffect(() => {
    refreshAppointments(
      false,
      false,
      selectedDate,
      selectedStatuses.length > 0 ? selectedStatuses : defaultStatuses
    );
  }, [refreshAppointments, selectedStatuses, defaultStatuses]);

  // Memoized handlers
  const handleDateSelect = useCallback(
    (date: string) => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setSelectedDate(date);
      const isAll = date == "";

      refreshAppointments(
        false,
        false,
        date,
        selectedStatuses.length > 0 ? selectedStatuses : defaultStatuses
      );
    },
    [refreshAppointments, selectedStatuses, defaultStatuses]
  );

  const handleSelectStatusFilter = useCallback(() => {
    if (selectedStatuses === tempStatuses) {
      filterSheetRef.current?.close();
      return;
    }

    Haptics.selectionAsync();
    setSelectedStatuses(tempStatuses);
    filterSheetRef.current?.close();
    refreshAppointments(
      true,
      false,
      selectedDate,
      tempStatuses.length > 0 ? tempStatuses : defaultStatuses
    );
  }, [refreshAppointments, selectedDate, tempStatuses, defaultStatuses]);

  const handleToggleAllStatuses = useCallback(() => {
    setTempStatuses((prev) =>
      prev.length === 0
        ? [
            AppointmentStatus.CREATED,
            AppointmentStatus.APPROVED,
            AppointmentStatus.FINISHED,
          ]
        : []
    );
  }, []);

  const handlePullToRefresh = useCallback(() => {
    refreshAppointments(
      false,
      true,
      selectedDate,
      selectedStatuses.length > 0 ? selectedStatuses : defaultStatuses
    );
  }, [refreshAppointments, selectedDate, selectedStatuses, defaultStatuses]);

  const clearStatusFilters = useCallback(() => {
    setTempStatuses([]);
    setSelectedStatuses([]);

    filterSheetRef.current?.close();
    refreshAppointments(false, false, selectedDate, defaultStatuses);
  }, [refreshAppointments, selectedDate, tempStatuses, defaultStatuses]);

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerShadowVisible: false,
          headerShown: true,
          headerTitle: () => (
            <HeaderTitle totalElements={appointments?.totalElements || 0} />
          ),
          headerStyle: { backgroundColor: Colors.white },
          headerLeft: () => <HeaderLeft />,
          headerRight: () => (
            <View
              style={{
                marginRight: 16,
                flexDirection: "row",
                alignItems: "center",
                columnGap: 12,
              }}
            >
              {statusLoading ? (
                <ActivityIndicator size="small" color={Colors.black} />
              ) : (
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "flex-start",
                    columnGap: 6,
                  }}
                  onPress={() => filterSheetRef.current?.expand()}
                >
                  <Filter variant="Linear" size={24} color={Colors.black} />
                  {selectedStatuses?.length > 0 && (
                    <Text
                      style={[
                        {
                          fontFamily: "medium",
                          color: Colors.primary,
                          bottom: 1,
                          fontSize: 13,
                        },
                      ]}
                    >
                      {selectedStatuses?.length}
                    </Text>
                  )}
                </Pressable>
              )}
            </View>
          ),
        }}
      />

      <HorizontalScrollCalendar
        onDateSelect={handleDateSelect}
        selectedDate={selectedDate}
      />

      <View style={styles.innerContainer}>
        {loading ? (
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <ActivityIndicator size={"small"} color={Colors.black} />
          </View>
        ) : (
          <View style={styles.listContainer}>
            {appointments?.elements?.length ? (
              <AppointmentsList
                statuses={selectedStatuses}
                hasNextPage={appointments?.hasNextPage}
                appointments={appointments?.elements!}
                loadingMore={loadingMore}
                onLoadMore={loadMoreAppointments}
                onPullToRefresh={handlePullToRefresh}
                updateAppointmentStatus={updateAppointmentStatus}
              />
            ) : (
              <EmptyList
                onPullToRefresh={handlePullToRefresh}
                selectedDate={selectedDate}
              />
            )}
          </View>
        )}
      </View>

      <Portal>
        <ReusableBottomSheet
          backdropPressBehavior="close"
          ref={filterSheetRef}
          customPadding={0}
          snapPoints={["55%"]}
        >
          <StatusFilterSheet
            clearStatusFilter={clearStatusFilters}
            selectedStatuses={selectedStatuses}
            tempStatuses={tempStatuses}
            onSelectStatus={(value) => {
              Haptics.selectionAsync();
              setTempStatuses((prev) =>
                prev.includes(value)
                  ? prev.filter((s) => s !== value)
                  : [...prev, value]
              );
            }}
            onToggleAllStatuses={handleToggleAllStatuses}
            onSelectFilter={handleSelectStatusFilter}
            onClose={() => filterSheetRef.current?.close()}
          />
        </ReusableBottomSheet>
      </Portal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  innerContainer: { flex: 1 },
  listContainer: { marginTop: 0, flex: 1 },
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default React.memo(Page);
