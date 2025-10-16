import React from "react";
import { ScrollView, Pressable, Text, StyleSheet } from "react-native";
import { Box, ArrowUp, ArrowDown, TickCircle } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
import * as Haptics from "expo-haptics";

interface FilterOption {
  label: string;
  icon: any;
  value: string | null;
}

const filters: FilterOption[] = [
  { label: "All", icon: Box, value: null },
  { label: "Low to high", icon: ArrowUp, value: "lowToHigh" },
  { label: "High to low", icon: ArrowDown, value: "highToLow" },
  { label: "Available", icon: TickCircle, value: "available" },
];

interface FilterSectionProps {
  filter: string | null;
  setFilter: (value: string | null) => void;
}

const FilterSection: React.FC<FilterSectionProps> = ({ filter, setFilter }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.filterContainer}
    >
      {filters.map(({ label, icon: Icon, value }) => (
        <Pressable
          key={label}
          onPress={() => {
            setFilter(value);
            Haptics.selectionAsync();
          }}
          style={[
            styles.filterButton,
            {
              backgroundColor: filter === value ? Colors.gray : Colors.white,
              borderWidth: 1,
              borderColor: Colors.gray,
            },
          ]}
        >
          <Text
            style={[
              styles.filterText,
              { color: filter === value ? Colors.black : Colors.black },
            ]}
          >
            {label}
          </Text>
          <Icon
            variant={label === "Available" ? "Bulk" : "TwoTone"}
            size={14}
            color={label === "Available" ? Colors.approved : Colors.black}
          />
        </Pressable>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  filterContainer: {
    alignItems: "center",
    columnGap: 8,
    paddingHorizontal: 16,
  },
  filterButton: {
    borderColor: Colors.gray,
    padding: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    columnGap: 5,
    borderRadius: 50,
    backgroundColor: Colors.white,
  },
  filterText: { fontFamily: "medium", color: Colors.black },
});

export default React.memo(FilterSection);
