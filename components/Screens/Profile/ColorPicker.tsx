import React, { useRef } from "react";
import { View, Text, Pressable, FlatList, StyleSheet } from "react-native";
import Colors from "@/app/constants/Colors";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import { colors } from "@/utils";
import { Add, TickCircle } from "iconsax-react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

interface ColorPickerBottomSheetProps {
  colorsSheetRef: any;
  selectedColor: string;
  onSelectColor: (color: string) => void;
}

const ColorPickerBottomSheet: React.FC<ColorPickerBottomSheetProps> = ({
  selectedColor,
  onSelectColor,
  colorsSheetRef,
}) => {
  const selectColor = (item: string) => {
    onSelectColor(item);
    Haptics.selectionAsync();
  };

  const closeColorsBottomSheet = () => {
    colorsSheetRef.current?.close();
  };

  const renderColorItem = ({ item }: { item: string }) => (
    <Pressable onPress={() => selectColor(item)} style={styles.colorItem}>
      <View style={[styles.colorBox, { backgroundColor: item }]} />
      {selectedColor === item && (
        <Animated.View
          entering={ZoomIn.springify().duration(200)}
          style={styles.tick}
        >
          <TickCircle variant="Bold" size={16} color={Colors.white} />
        </Animated.View>
      )}
    </Pressable>
  );

  return (
    <ReusableBottomSheet
      backdropPressBehavior="close"
      ref={colorsSheetRef}
      snapPoints={["40%"]}
    >
      <BottomSheetScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Select color</Text>
          <Pressable onPress={closeColorsBottomSheet}>
            <View style={styles.closeButton}>
              <View style={{ transform: "rotate(-45deg)" }}>
                <Add variant="Linear" size={20} color={Colors.black} />
              </View>
            </View>
          </Pressable>
        </View>
        <FlatList
          scrollEnabled={false}
          data={colors}
          contentContainerStyle={styles.flatListContent}
          columnWrapperStyle={styles.columnWrapper}
          numColumns={8}
          renderItem={renderColorItem}
          keyExtractor={(item, index) => index.toString()}
        />
      </BottomSheetScrollView>
    </ReusableBottomSheet>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 28,
  },
  header: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontFamily: "medium",
    fontSize: 18,
    color: Colors.black,
  },
  closeButton: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: 34,
    height: 34,
    backgroundColor: Colors.gray,
    borderRadius: 50,
  },
  flatListContent: {
    marginTop: 24,
    gap: 8,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  columnWrapper: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  colorItem: {
    alignItems: "center",
    justifyContent: "center",
    width: 38,
    height: 38,
  },
  colorBox: {
    width: "100%",
    height: "100%",
    borderRadius: 15,
  },
  tick: {
    position: "absolute",
    alignSelf: "center",
  },
});

export default React.memo(ColorPickerBottomSheet);
