import React from "react";
import { View, Text, Pressable, Platform } from "react-native";
import Colors from "@/app/constants/Colors";
import { Edit, Trash, ArrowRight } from "iconsax-react-native";
import globlaStyle from "@/globlaStyle";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import { Portal } from "@gorhom/portal";
import { Absence } from "@/app/data/models";

interface SettingsBottomSheetProps {
  settingsSheet: React.RefObject<any>;
  selectedAbsence: Absence | null;
  onEdit: () => void;
  onDelete: (absenceId: string) => void;
}

export const SettingsBottomSheet: React.FC<SettingsBottomSheetProps> =
  React.memo(({ settingsSheet, selectedAbsence, onEdit, onDelete }) => (
    <Portal>
      <ReusableBottomSheet
        detached={true}
        customPadding={0}
        backdropPressBehavior="close"
        snapPoints={[Platform.OS === "android" ? "25%" : "31%"]}
        ref={settingsSheet}
      >
        {selectedAbsence && (
          <View style={{ flex: 1 }}>
            <View style={globlaStyle.bottomSheetTitle}>
              <Text style={{ fontFamily: "medium", color: Colors.black }}>
                {selectedAbsence?.reason}
              </Text>
            </View>
            <Pressable onPress={onEdit} style={{ flex: 1 }}>
              <View
                style={[
                  globlaStyle.bottomSheetActionContainer,
                  {
                    borderBottomColor: `${Colors.black}0A`,
                    borderBottomWidth: 1,
                  },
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
                  <ArrowRight
                    variant="TwoTone"
                    color={Colors.black}
                    size={16}
                  />
                </View>
              </View>
            </Pressable>
            <Pressable
              onPress={() => {
                onDelete(selectedAbsence.id);
                settingsSheet.current?.close();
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
                  <ArrowRight
                    variant="TwoTone"
                    color={Colors.black}
                    size={16}
                  />
                </View>
              </View>
            </Pressable>
          </View>
        )}
      </ReusableBottomSheet>
    </Portal>
  ));
