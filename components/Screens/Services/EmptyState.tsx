import React from "react";
import { Text, View } from "react-native";
import { EmojiNormal, Add } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
import CircleButton from "@/components/Buttons/CircleButton";
import { router } from "expo-router";
import { Category } from "@/app/data/models";

interface EmptyServiceStateProps {
  categoryName: string | string[];
  tenantId: string | undefined;
  categoryId: string | string[];
  category: Category | null;
}

export const EmptyServiceState = React.memo(({
  categoryName,
  tenantId,
  categoryId,
  category,
}: EmptyServiceStateProps) => (
  <View style={{ height: "100%", justifyContent: "center", alignItems: "center" }}>
    <EmojiNormal variant="Bulk" size={72} color={Colors.black} />
    <Text
      style={{
        fontFamily: "medium",
        marginTop: 10,
        color: Colors.black,
        textAlign: "center",
      }}
    >
      You currently have no services {"\n"}created in {categoryName}. Let's create some
    </Text>
    <View style={{ marginTop: 20 }}>
      <CircleButton
        onPress={() =>
          router.push({
            pathname: "/menu/newService",
            params: {
              tenantId,
              categoryId,
              category: JSON.stringify(category),
            },
          })
        }
        color={Colors.black}
      >
        <Add variant="Linear" size={24} color={Colors.white} />
      </CircleButton>
    </View>
  </View>
));