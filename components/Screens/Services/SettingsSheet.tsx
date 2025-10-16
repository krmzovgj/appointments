import React from "react";
import { Pressable, Text, View, Platform } from "react-native";
import { Edit, Trash, ArrowRight } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
import { Service } from "@/app/data/models";
import globlaStyle from "@/globlaStyle";
import BottomSheet from "@gorhom/bottom-sheet";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";

interface ServiceSettingsSheetProps {
  sheetRef: React.RefObject<BottomSheet>;
  selectedService: Service | null;
  onEditService: () => void;
  onDeleteService: (service: Service) => void;
}

export const ServiceSettingsSheet = React.memo(({
  sheetRef,
  selectedService,
  onEditService,
  onDeleteService,
}: ServiceSettingsSheetProps) => (
  <ReusableBottomSheet
    detached={true}
    customPadding={0}
    backdropPressBehavior="close"
    snapPoints={[Platform.OS === "android" ? "25%" : "31%"]}
    ref={sheetRef}
  >
    {selectedService && (
      <View style={{ flex: 1 }}>
        <View style={globlaStyle.bottomSheetTitle}>
          <Text style={{ fontFamily: "medium", color: Colors.black }}>
            {selectedService.name}
          </Text>
        </View>
        <Pressable onPress={onEditService} style={{ flex: 1 }}>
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
            onDeleteService(selectedService);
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
