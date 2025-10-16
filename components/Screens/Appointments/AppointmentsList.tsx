import Colors from "@/app/constants/Colors";
import { Appointment, AppointmentStatus } from "@/app/data/models";
import AppointmentCard from "@/components/Cards/SmallAppointmentCard";
import { FlashList } from "@shopify/flash-list";
import { ArrowDown } from "iconsax-react-native";
import React, { useCallback } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const MemoizedAppointmentCard = React.memo(AppointmentCard);

interface AppointmentsListProps {
  statuses: AppointmentStatus[];
  appointments: Appointment[];
  loadingMore: boolean;
  hasNextPage: boolean | undefined;
  onLoadMore: () => void;
  onPullToRefresh: () => void;
  updateAppointmentStatus: (newStatus: AppointmentStatus, id: string) => void;
}

export const AppointmentsList: React.FC<AppointmentsListProps> = React.memo(
  ({
    statuses,
    appointments,
    loadingMore,
    hasNextPage,
    onLoadMore,
    onPullToRefresh,
    updateAppointmentStatus,
  }) => {
    const renderItem = useCallback(
      ({ item }: { item: Appointment }) => (
        <MemoizedAppointmentCard
          statuses={statuses}
          appointment={item}
          updateAppointmentStatus={updateAppointmentStatus}
          key={`${item.id}-${item.status}`}
        />
      ),
      [updateAppointmentStatus]
    );

    const keyExtractor = useCallback((item: Appointment) => item.id, []);

    return (
      <View style={{ flex: 1 }}>
        <FlashList
          data={appointments}
          renderItem={renderItem}
          estimatedItemSize={92}
          keyExtractor={keyExtractor}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={false}
              onRefresh={onPullToRefresh}
              tintColor={Colors.black}
            />
          }
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListFooterComponent={() =>
            loadingMore ? (
              <View style={{ marginBottom: 30, marginTop: 20 }}>
                <ActivityIndicator size="small" color={Colors.black} />
              </View>
            ) : (
              <>
                {hasNextPage && (
                  <TouchableOpacity
                    style={{
                      marginTop: 20,
                      marginBottom: 30,
                      alignSelf: "center",
                      flexDirection: "row",
                      alignItems: "center",
                      columnGap: 6,
                    }}
                    onPress={onLoadMore}
                  >
                    <Text
                      style={{
                        color: Colors.black,
                        fontFamily: "medium",
                        fontSize: 15,
                      }}
                    >
                      Load more
                    </Text>
                    <ArrowDown
                      variant="TwoTone"
                      size={17}
                      color={Colors.primary}
                    />
                  </TouchableOpacity>
                )}
              </>
            )
          }
        />
      </View>
    );
  }
);

const styles = StyleSheet.create({
  separator: {
    width: "80%",
    height: 1,
    backgroundColor: `${Colors.black}0A`,
    alignSelf: "flex-end",
  },
});
