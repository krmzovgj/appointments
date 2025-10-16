import React from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import BottomSheet from "@gorhom/bottom-sheet";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import { NotificationBing } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";

interface PushNotificationBottomSheetProps {
  notificationPremissionRef: React.RefObject<BottomSheet>;
  loadingToken: boolean;
  onEnableNotifications: () => void;
}

const PushNotificationBottomSheet: React.FC<PushNotificationBottomSheetProps> = ({
  notificationPremissionRef,
  loadingToken,
  onEnableNotifications,
}) => {
  return (
    <ReusableBottomSheet
      enablePanDownToClose={false}
      ref={notificationPremissionRef}
      snapPoints={["45%"]}
      backdropPressBehavior="none"
    >
      <View style={{ flex: 1, justifyContent: "space-between" }}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <View
            style={{
              width: 85,
              height: 85,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: Colors.gray,
              borderRadius: 50,
            }}
          >
            <NotificationBing color={Colors.primary} variant="TwoTone" size={34} />
          </View>
          <Text
            style={{
              fontFamily: "semiBold",
              color: Colors.black,
              textAlign: "center",
              fontSize: 20,
              marginTop: 20,
            }}
          >
            Push Notifications
          </Text>
          <Text
            style={{
              marginTop: 12,
              fontFamily: "medium",
              textAlign: "center",
              fontSize: 13,
              color: Colors.black + "9A",
            }}
          >
            Click to enable if you want to be notified {"\n"}about the status of your appointments.
          </Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", columnGap: 10, marginTop: 14 }}>
          <Pressable
            onPress={() => notificationPremissionRef.current?.close()}
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingVertical: 20,
              borderRadius: 50,
              flex: 1,
              backgroundColor: Colors.gray,
            }}
          >
            <Text style={{ fontFamily: "medium", color: Colors.black }}>Not now</Text>
          </Pressable>
          <Pressable
            onPress={onEnableNotifications}
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingVertical: 20,
              borderRadius: 50,
              flex: 1,
              backgroundColor: Colors.black,
            }}
          >
            {loadingToken ? (
              <ActivityIndicator size={"small"} color={Colors.white} />
            ) : (
              <Text style={{ fontFamily: "medium", color: Colors.white }}>Enable</Text>
            )}
          </Pressable>
        </View>
      </View>
    </ReusableBottomSheet>
  );
};

export default React.memo(PushNotificationBottomSheet);