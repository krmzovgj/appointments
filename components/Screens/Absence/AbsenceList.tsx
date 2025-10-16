import React from "react";
import { View, FlatList } from "react-native";
import Colors from "@/app/constants/Colors";
import { Absence } from "@/app/data/models";
import { AbsenceCard } from "./AbsenceCard";
import { FlashList } from "@shopify/flash-list";

interface AbsenceListProps {
  absences: Absence[];
  onSelectAbsence: (item: Absence) => void;
}

export const AbsenceList: React.FC<AbsenceListProps> = ({
  absences,
  onSelectAbsence,
}) => (
  <View
    style={{
      padding: 16,
      borderRadius: 30,
      backgroundColor: Colors.gray,
      marginBottom: 12,
      flex: 1,
    }}
  >
    <FlashList
      estimatedItemSize={72}
      data={absences}
      renderItem={({ item }) => (
        <AbsenceCard item={item} onLongPress={onSelectAbsence} />
      )}
      keyExtractor={(item) => item.id} // Use unique ID as key
      ItemSeparatorComponent={() => (
        <View
          style={{
            height: 1,
            alignSelf: "flex-end",
            backgroundColor: Colors.black + "0A",
            marginVertical: 20,
            width: "82%",
          }}
        />
      )}
    />
  </View>
);
