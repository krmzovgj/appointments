import Colors from "@/app/constants/Colors";
import { formatDateWithMonth } from "@/components/Cards/AppointmentCard";
import { DirectInbox } from "iconsax-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { RefreshControl } from "react-native-gesture-handler";
import Animated, { FadeIn } from "react-native-reanimated";

interface EmptyListProps {
  onPullToRefresh: () => void;
  selectedDate: string | null;
}

export const EmptyList: React.FC<EmptyListProps> = React.memo(
  ({ selectedDate, onPullToRefresh }) => {
    let message: React.ReactNode =
      "Your schedule is clear, \nno appointments found";
    if (selectedDate)
      message = (
        <Text style={styles.emptyText}>
          Nothing is scheduled {"\n"}
          <Text style={{ color: Colors.primary }}>
            {formatDateWithMonth(selectedDate)}
          </Text>{" "}
          for now
        </Text>
      );

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            onRefresh={onPullToRefresh}
            refreshing={false}
            tintColor={Colors.black}
          />
        } 
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View style={styles.emptyListContainer}>
          <View style={styles.emptyListSubContainer}>
            <DirectInbox variant="Bold" size={52} color={Colors.black} />
            <View style={styles.emptyTextContainer}>
              <Text style={styles.emptyText}>{message}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    );
  }
);

const styles = StyleSheet.create({
  emptyListContainer: {
    padding: 16,
    marginHorizontal: 22,
    borderWidth: 1,
    borderColor: `${Colors.black}4A`,
    borderStyle: "dashed",
    backgroundColor: Colors.white,
    borderRadius: 32,
    marginBottom: 24,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  emptyListSubContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  emptyTextContainer: { alignItems: "center", marginTop: 12, marginBottom: 16 },
  emptyText: { fontFamily: "medium", textAlign: "center", color: Colors.black },
  filterButton: {
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    columnGap: 5,
    borderRadius: 50,
  },
  statusIcon: { marginHorizontal: 4 },
});
