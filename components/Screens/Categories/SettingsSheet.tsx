import React from "react";
import { Pressable, Text, View, Platform } from "react-native";
import { Edit, Trash, ArrowRight } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
import { Category } from "@/app/data/models";
import globlaStyle from "@/globlaStyle";
import BottomSheet from "@gorhom/bottom-sheet";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";

interface CategorySettingsSheetProps {
  sheetRef: React.RefObject<BottomSheet>;
  selectedCategory: Category | null;
  onEditCategory: () => void;
  onDeleteCategory: (category: Category) => void;
}

export const CategorySettingsSheet = React.memo(({
  sheetRef,
  selectedCategory,
  onEditCategory,
  onDeleteCategory,
}: CategorySettingsSheetProps) => (
  <ReusableBottomSheet
    detached={true}
    customPadding={0}
    backdropPressBehavior="close"
    snapPoints={[Platform.OS === "android" ? "25%" : "31%"]}
    ref={sheetRef}
  >
    {selectedCategory && (
      <View style={{ flex: 1 }}>
        <View style={globlaStyle.bottomSheetTitle}>
          <Text style={{ fontFamily: "medium", color: Colors.black }}>
            {selectedCategory.name}
          </Text>
        </View>
        <Pressable onPress={onEditCategory} style={{ flex: 1 }}>
          <View
            style={[
              globlaStyle.bottomSheetActionContainer,
              { borderBottomColor: `${Colors.black}0A`, borderBottomWidth: 1 },
            ]}
          >
            <View style={globlaStyle.bottomSheetIcon}>
              <Edit size={20} variant="Bulk" color={Colors.black} />
            </View>
            <View style={globlaStyle.bottomSheetItemText}>
              <Text
                style={{
                  fontFamily: "medium",
                  marginLeft: 14,
                  color: Colors.black,
                }}
              >
                Edit
              </Text>
              <ArrowRight variant="TwoTone" color={Colors.black} size={16} />
            </View>
          </View>
        </Pressable>
        <Pressable
          onPress={() => {
            onDeleteCategory(selectedCategory);
            sheetRef.current?.close();
          }}
          style={{ flex: 1 }}
        >
          <View style={globlaStyle.bottomSheetActionContainer}>
            <View style={globlaStyle.bottomSheetIcon}>
              <Trash size={20} variant="Bulk" color="red" />
            </View>
            <View style={globlaStyle.bottomSheetItemText}>
              <Text
                style={{
                  fontFamily: "medium",
                  marginLeft: 14,
                  color: Colors.black,
                }}
              >
                Delete
              </Text>
              <ArrowRight variant="TwoTone" color={Colors.black} size={16} />
            </View>
          </View>
        </Pressable>
      </View>
    )}
  </ReusableBottomSheet>
));
