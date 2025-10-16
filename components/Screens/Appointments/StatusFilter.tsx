import Colors from "@/app/constants/Colors";
import { AppointmentStatus } from "@/app/data/models";
import { Award, TickCircle, Timer } from "iconsax-react-native";
import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";

interface StatusFilterSheetProps {
  selectedStatuses: AppointmentStatus[];
  tempStatuses: AppointmentStatus[];
  onSelectStatus: (value: AppointmentStatus) => void;
  onToggleAllStatuses: () => void;
  onSelectFilter: () => void;
  clearStatusFilter: () => void;
  onClose: () => void;
}

export const StatusFilterSheet: React.FC<StatusFilterSheetProps> = React.memo(
  ({
    selectedStatuses,
    tempStatuses,
    onSelectStatus,
    onToggleAllStatuses,
    onSelectFilter,
    clearStatusFilter,
    onClose,
  }) => {

    
    return (
      <View style={styles.statusSheetContainer}>
        <View style={styles.dateSheetHeader}>
          <TouchableOpacity onPress={onClose} style={styles.backButton}>
            <Text style={styles.backText}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.dateSheetTitle}>Filter By Status</Text>
          <TouchableOpacity onPress={onSelectFilter} style={styles.addButton}>
            <Text style={styles.addText}>Add</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.statusScrollContent}
        >
          {[
            {
              label: "CREATED",
              value: AppointmentStatus.CREATED,
              Icon: Timer,
              color: Colors.created,
            },
            {
              label: "APPROVED",
              value: AppointmentStatus.APPROVED,
              Icon: TickCircle,
              color: Colors.approved,
            },
            {
              label: "FINISHED",
              value: AppointmentStatus.FINISHED,
              Icon: Award,
              color: Colors.finished,
            },
          ].map(({ label, value, Icon, color }) => (
            <Pressable
              key={label}
              onPress={() => onSelectStatus(value)}
              style={styles.statusItem}
            >
              <View style={styles.statusItemContent}>
                <Icon variant="Bulk" size={24} color={color} />
                <Text style={styles.statusText}>{label}</Text>
              </View>
              {tempStatuses.includes(value) ? (
                <Animated.View
                  key={"selected"}
                  entering={ZoomIn.springify().duration(150)}
                >
                  <TickCircle variant="Bold" size={22} color={Colors.black} />
                </Animated.View>
              ) : (
                <Animated.View key={"unselected"} entering={FadeIn}>
                  <TickCircle
                    variant="Linear"
                    size={22}
                    color={Colors.black + "4A"}
                  />
                </Animated.View>
              )}
            </Pressable>
          ))}
        </ScrollView>
        <View style={styles.footer}>
          <TouchableOpacity onPress={onToggleAllStatuses}>
            <Text style={{ fontFamily: "medium", color: Colors.black }}>
              {tempStatuses.length === 0 ? "Select all" : "Deselect all"}
            </Text>
          </TouchableOpacity>

          {selectedStatuses.length > 0 && (
            <TouchableOpacity onPress={clearStatusFilter}>
              <Text style={{ fontFamily: "medium", color: Colors.cancel }}>
                Clear Filter
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  statusSheetContainer: { flex: 1 },
  dateSheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomColor: `${Colors.black}0A`,
  },
  backButton: { width: "25%", alignItems: "flex-start" },
  backText: { fontFamily: "medium", color: Colors.black },
  dateSheetTitle: { fontFamily: "medium", color: Colors.black },
  addButton: { width: "25%", alignItems: "flex-end" },
  addText: { fontFamily: "medium", color: Colors.primary },
  statusScrollContent: { marginTop: 20, paddingHorizontal: 16 },
  statusItem: {
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusItemContent: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 16,
  },
  statusText: { fontFamily: "medium", fontSize: 16, color: Colors.black },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderTopColor: Colors.gray,
    borderTopWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  countBadge: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    backgroundColor: Colors.black,
    borderRadius: 50,
  },
  countText: { fontFamily: "medium", color: Colors.white, lineHeight: 0 },
});
