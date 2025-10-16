import React from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import Colors from "@/app/constants/Colors";
import { Clock } from "iconsax-react-native";
import { router } from "expo-router";
import { FlashList } from "@shopify/flash-list";
import SectionHeader from "@/components/UI/SectionHeader";

interface CustomDaysSectionProps {
  customDays: any[];
}

export const CustomDaysSection: React.FC<CustomDaysSectionProps> = React.memo(
  ({ customDays }) => {
    if (customDays.length === 0) return null;

    return (
      <View>
        <View style={[{ marginTop: 20, marginBottom: 12 }]}>
          <SectionHeader
            icon={<Clock variant="Bold" size={16} color={Colors.black} />}
            label="Custom Days"
          />
        </View>

        <View style={styles.list}>
          <FlashList
            estimatedItemSize={64}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => (
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/workingHours/newDay",
                    params: {
                      edit: "true",
                      startTime: item.openingHour,
                      endTime: item.closingHour,
                      day: item.day,
                      isWorking: String(item.isWorkingDay),
                    },
                  })
                }
                style={styles.itemContainer}
              >
                <View>
                  <Text
                    style={[
                      styles.statusText,
                      {
                        color: item.isWorkingDay
                          ? Colors.approved
                          : Colors.cancel,
                      },
                    ]}
                  >
                    {item.isWorkingDay ? "WORKING" : "NON-WORKING"}
                  </Text>
                  <Text style={styles.dayText}>{item.day}</Text>
                </View>

                {item.isWorkingDay && (
                  <View>
                    <View style={styles.timeContainer}>
                      <Text style={styles.timeLabel}>Open:</Text>
                      <Text style={styles.timeValue}>
                        {item?.openingHour?.slice(0, 5)}
                      </Text>
                    </View>
                    <View style={styles.timeContainer}>
                      <Text style={styles.timeLabel}>Close:</Text>
                      <Text style={styles.timeValue}>
                        {item?.closingHour?.slice(0, 5)}
                      </Text>
                    </View>
                  </View>
                )}
              </Pressable>
            )}
            scrollEnabled={false}
            data={customDays}
            keyExtractor={(item) => item.day.toString()}
          />
        </View>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  sectionTitleContainer: {
    width: "auto",
    alignSelf: "flex-start",
    backgroundColor: Colors.gray,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 14,
    color: Colors.black,
    marginLeft: 6,
    fontFamily: "medium",
  },
  list: {
    backgroundColor: Colors.gray,
    borderRadius: 26,
  },
  separator: {
    width: "100%",
    height: 1,
    backgroundColor: Colors.black + "0A",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  statusText: {
    fontFamily: "semiBold",
    fontSize: 11,
    textTransform: "uppercase",
  },
  dayText: {
    fontFamily: "medium",
    color: Colors.black,
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 8,
    justifyContent: "flex-end",
  },
  timeLabel: {
    fontFamily: "medium",
    color: Colors.black + "9A",
    fontSize: 12,
  },
  timeValue: {
    fontFamily: "medium",
    color: Colors.black,
    fontSize: 12,
  },
});
