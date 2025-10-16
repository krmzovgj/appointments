import Colors from "@/app/constants/Colors";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import globlaStyle from "@/globlaStyle";
import { ArrowRight, BoxTick, Trash } from "iconsax-react-native";
import React from "react";
import { Platform, Pressable, Text, View } from "react-native";

interface SettingsBottomSheetProps {
  bottomSheetRef: any;
  unreadCount: number;
  totalElements: number;
  onReadAll: () => void;
  onDeleteAll: () => void;
}

const SettingsBottomSheet: React.FC<SettingsBottomSheetProps> = ({
  bottomSheetRef,
  unreadCount,
  totalElements,
  onReadAll,
  onDeleteAll,
}) => {
  return (
    <ReusableBottomSheet
      detached={true}
      customPadding={0}
      backdropPressBehavior="close"
      snapPoints={[Platform.OS === "android" ? "25%" : "31%"]}
      ref={bottomSheetRef}
    >
      <View style={{ flex: 1 }}>
        <View style={globlaStyle.bottomSheetTitle}>
          <Text style={{ fontFamily: "medium", color: Colors.black }}>
            Notifications
          </Text>
        </View>
        <Pressable
          style={{ flex: 1 }}
          disabled={unreadCount < 1}
          onPress={onReadAll}
        >
          <View
            style={[
              globlaStyle.bottomSheetActionContainer,
              unreadCount < 1 && globlaStyle.disabledOpacity,
              { borderBottomColor: Colors.black + "0A", borderBottomWidth: 1 },
            ]}
          >
            <View style={globlaStyle.bottomSheetIcon}>
              <BoxTick size={20} variant="Bulk" color={Colors.black} />
            </View>
            <View style={globlaStyle.bottomSheetItemText}>
              <Text
                style={{
                  fontFamily: "medium",
                  marginLeft: 14,
                  color: Colors.black,
                }}
              >
                Read All
              </Text>
              <ArrowRight variant="TwoTone" color={Colors.black} size={16} />
            </View>
          </View>
        </Pressable>
        <Pressable
          style={{ flex: 1 }}
          disabled={totalElements === 0}
          onPress={onDeleteAll}
        >
          <View
            style={[
              globlaStyle.bottomSheetActionContainer,
              totalElements === 0 && globlaStyle.disabledOpacity,
            ]}
          >
            <View style={globlaStyle.bottomSheetIcon}>
              <Trash size={20} variant="Bulk" color={"red"} />
            </View>
            <View style={globlaStyle.bottomSheetItemText}>
              <Text
                style={{
                  fontFamily: "medium",
                  marginLeft: 14,
                  color: Colors.black,
                }}
              >
                Delete All
              </Text>
              <ArrowRight variant="TwoTone" color={Colors.black} size={16} />
            </View>
          </View>
        </Pressable>
      </View>
    </ReusableBottomSheet>
  );
};

export default React.memo(SettingsBottomSheet);
