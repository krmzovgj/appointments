import React from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import Colors from "@/app/constants/Colors";
import { Add, TickCircle } from "iconsax-react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import { Portal } from "@gorhom/portal";
import { FlashList } from "@shopify/flash-list";

interface WeekSelectorBottomSheetProps {
  weekRef: React.RefObject<any>;
  week: any[];
  newDay: (item: any) => void;
}

export const WeekSelectorBottomSheet: React.FC<WeekSelectorBottomSheetProps> =
  React.memo(({ weekRef, week, newDay }) => (
    <Portal>
      <ReusableBottomSheet
        customPadding={0}
        backdropPressBehavior="close"
        ref={weekRef}
        snapPoints={["70%"]}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Pressable onPress={() => weekRef.current?.close()}>
              <View style={styles.closeButton}>
                <View style={{ transform: "rotate(-45deg)" }}>
                  <Add variant="Linear" size={20} color={Colors.black} />
                </View>
              </View>
            </Pressable>
            <Text style={styles.headerText}>Select day</Text>
            <View style={{ width: 34 }} />
          </View>

          <FlashList
            estimatedItemSize={63}
            data={week}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            keyExtractor={(item, index) => `${item}-${index}`}
            renderItem={({ item }) => (
              <Pressable
                disabled={item.disabled}
                onPress={() => newDay(item)}
                style={[styles.item, { opacity: item.disabled ? 0.35 : 1 }]}
              >
                <Text style={styles.dayText}>{item.day}</Text>
                {item.selected ? (
                  <Animated.View entering={ZoomIn.springify().duration(250)}>
                    <TickCircle variant="Bold" size={23} color={Colors.black} />
                  </Animated.View>
                ) : (
                  <Animated.View
                    entering={ZoomIn.springify().duration(200)}
                    style={styles.unselectedCircle}
                  />
                )}
              </Pressable>
            )}
          />
        </View>
      </ReusableBottomSheet>
    </Portal>
  ));

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  header: {
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  closeButton: {
    justifyContent: "center",
    alignItems: "center",
    width: 34,
    height: 34,
    backgroundColor: Colors.gray,
    borderRadius: 50,
  },
  headerText: {
    fontFamily: "medium",
    color: Colors.black,
  },
  separator: {
    height: 1,
    width: "100%",
    backgroundColor: Colors.black + "0A",
  },
  item: {
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 20,
    justifyContent: "space-between",
  },
  dayText: {
    fontFamily: "medium",
    color: Colors.black,
  },
  unselectedCircle: {
    width: 23,
    height: 23,
    borderWidth: 1,
    borderRadius: 50,
    borderStyle: "dashed",
    borderColor: Colors.black + "9A",
  },
});
