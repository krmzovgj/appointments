import Colors from "@/app/constants/Colors";
import Urls from "@/app/constants/Urls";
import { Direct } from "iconsax-react-native";
import moment from "moment";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";

// Utility functions
const generateDates = (): string[] => {
  return Array.from({ length: 30 }, (_, i) =>
    moment().add(i, "days").format("YYYY-MM-DD")
  );
};

const getShortDayName = (dateString: string): string =>
  moment(dateString).format("ddd").slice(0, 3);

// Animated Date Button Component
const DateButton = React.memo(
  ({
    dateString,
    isSelected,
    isDisabled,
    onPress,
  }: {
    dateString: string;
    isSelected: boolean;
    isDisabled: boolean;
    onPress: () => void;
  }) => {
    return (
      <View>
        <Pressable
          disabled={isDisabled}
          style={[
            styles.dateButton,
            isSelected && styles.selectedDateButton,
            isDisabled && { opacity: 0.35 },
          ]}
          onPress={onPress}
        >
          <Text
            style={[styles.dateText, isSelected && styles.selectedDateText]}
          >
            {moment(dateString).format("DD")}
          </Text>
          <Text style={[styles.dayText, isSelected && styles.selectedDayText]}>
            {getShortDayName(dateString)}
          </Text>
          {isSelected && (
            <Animated.View
              entering={ZoomIn.springify().duration(200)}
              style={{
                position: "absolute",
                bottom: 10,
                height: 3,
                width: 20,
                borderRadius: 50,
                backgroundColor: Colors.primary,
                alignSelf: "center",
              }}
            />
          )}
        </Pressable>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.dateString === nextProps.dateString &&
    prevProps.isSelected === nextProps.isSelected &&
    prevProps.isDisabled === nextProps.isDisabled &&
    prevProps.onPress === nextProps.onPress
);

const HorizontalScrollCalendar = ({
  onDateSelect,
  selectedDate: externalSelectedDate,
}: {
  onDateSelect?: (date: string) => void;
  selectedDate?: string | null;
}) => {

  const dates = useMemo(() => generateDates(), []);

  const [selectedDate, setSelectedDate] = useState<string>(
    externalSelectedDate !== undefined ? externalSelectedDate || "" : ""
  );
  const [disabledDates, setdisabledDates] = useState<string[]>([])
  
  useEffect(() => {
    if (externalSelectedDate !== undefined) {
      setSelectedDate(externalSelectedDate || "");
    }
  }, [externalSelectedDate]);

  const handleDateSelect = useCallback(
    (dateString: string) => () => {
      if (selectedDate === dateString) return;
      setSelectedDate(dateString);
      onDateSelect?.(dateString);
    },
    [selectedDate, onDateSelect]
  );

  const renderItem = useCallback(
    ({ item: dateString }: { item: string }) => {
      const isSelected = selectedDate === dateString;
      const isDisabled = disabledDates.includes(dateString);

      return (
        <DateButton
          dateString={dateString}
          isSelected={isSelected}
          isDisabled={isDisabled}
          onPress={handleDateSelect(dateString)}
        />
      );
    },
    [selectedDate, handleDateSelect, disabledDates]
  );

  const itemWidth = 70;

  return (
    <View style={styles.container}>
      <FlatList
        maxToRenderPerBatch={4}
        windowSize={3}
        updateCellsBatchingPeriod={50}
        style={{ overflow: "visible" }}
        scrollEventThrottle={16}
        data={dates}
        ListHeaderComponent={() => {
          const isAllSelected = selectedDate === "";
          return (
            <Pressable
              onPress={handleDateSelect("")} // Pass the returned function directly
              style={[
                styles.dateButton,
                isAllSelected && styles.selectedDateButton,
                { marginRight: 8 },
              ]}
            >
              <Direct
                style={{ marginBottom: 4 }}
                size={20}
                color={isAllSelected ? Colors.primary : Colors.black}
                variant="Bulk"
              />
              <Text
                style={[
                  styles.dayText,
                  isAllSelected && styles.selectedDayText,
                ]}
              >
                All
              </Text>
            </Pressable>
          );
        }}
        renderItem={renderItem}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={itemWidth + 8}
        decelerationRate="fast"
        contentContainerStyle={styles.listContent}
        initialNumToRender={10}
        ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
        getItemLayout={(data, index) => ({
          length: itemWidth + 8,
          offset: (itemWidth + 8) * index,
          index,
        })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    paddingVertical: 12,
    paddingTop: 16,
  },
  listContent: {
    paddingHorizontal: 16,
  },
  dateButton: {
    width: 70,
    height: 90,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.gray,
  },
  selectedDateButton: {
    backgroundColor: Colors.gray,
  },
  selectedDayText: {
    color: Colors.black,
  },
  dayText: {
    fontSize: 12,
    marginTop: 2,
    color: Colors.black + "90",
    fontFamily: "medium",
  },
  dateText: {
    fontSize: 18,
    color: Colors.black,
    fontFamily: "medium",
  },
  selectedDateText: {
    color: Colors.primary,
  },
});

export default React.memo(HorizontalScrollCalendar);
