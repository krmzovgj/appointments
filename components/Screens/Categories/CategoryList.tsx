import React from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { Folder2 } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
import { Category } from "@/app/data/models";
import { FlashList } from "@shopify/flash-list";

interface CategoryListProps {
  categories: Category[];
  onSelectCategory: (category: Category) => void;
  onOpenServices: (category: Category) => void;
}
export const CategoryList = ({
  categories,
  onSelectCategory,
  onOpenServices,
}: CategoryListProps) => (
  <FlashList
    estimatedItemSize={77}
    data={categories}
    contentContainerStyle={{ paddingTop: 20, paddingHorizontal: 16 }}
    keyExtractor={(item: Category) => item.id.toString()}
    ItemSeparatorComponent={() => <View style={{ height: 6 }} />}
    renderItem={({ item }: { item: Category }) => (
      <Pressable
        onLongPress={() => onSelectCategory(item)}
        onPress={() => onOpenServices(item)}
        style={{
          flexDirection: "row",
          paddingHorizontal: 14,
          justifyContent: "space-between",
          paddingVertical: 14,
          paddingRight: 24,
          alignItems: "center",
          borderRadius: 50,
          backgroundColor: Colors.gray,
        }}
      >
        <View
          style={{ flexDirection: "row", alignItems: "center", columnGap: 10 }}
        >
          <View
            style={{
              width: 40,
              height: 40,
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 50,
              backgroundColor: Colors.white,
            }}
          >
            <Folder2 variant="Bulk" size={18} color={Colors.black} />
          </View>
          <Text
            style={{ fontFamily: "medium", fontSize: 15, color: Colors.black }}
          >
            {item.name}
          </Text>
        </View>
      </Pressable>
    )}
  />
);
