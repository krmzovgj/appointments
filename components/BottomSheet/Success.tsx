import React, { useCallback, useState } from "react";
import { View, Text, Appearance, ActivityIndicator } from "react-native";
import PrimaryButton from "../Buttons/PrimaryButton";
import ReusableBottomSheet from "./BottomSheet";
import { TickCircle } from "iconsax-react-native";
import BottomSheet from "@gorhom/bottom-sheet";
import Animated, { FadeInDown, ZoomIn } from "react-native-reanimated";
import Colors from "@/app/constants/Colors";

type SuccessBottomSheetProps = {
  loading?: boolean;
  snapPoints?: string;
  buttonLabel: string;
  icon: React.ReactNode;
  message: string;
  onContinue: () => void;
};

const SuccessBottomSheet = React.forwardRef<
  BottomSheet,
  SuccessBottomSheetProps
>(({ loading, buttonLabel, snapPoints, icon, message, onContinue }, ref) => {
  const [toggleAnimation, setToggleAnimation] = useState(false);

  const handleSheetChanges = useCallback((index: number) => {
    if (index >= 0) {
      setToggleAnimation(true);
    }
  }, []);

  return (
    <ReusableBottomSheet
      enableOverDrag={false}
      enablePanDownToClose={false}
      onChange={handleSheetChanges}
      ref={ref}
      snapPoints={snapPoints ? [snapPoints] : ["50%"]}
    >
      <View
        style={{
          justifyContent: "center",
          flex: 1,
        }}
      >
        {toggleAnimation ? (
          <View
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Animated.View entering={ZoomIn.springify().duration(400)}>
              <TickCircle variant="Bold" size={120} color={Colors.black} />
            </Animated.View>
            <Animated.View
              entering={FadeInDown.springify().delay(50).duration(600)}
            >
              <Text
                style={{
                  fontFamily: "medium",
                  fontSize: 16,
                  marginTop: 8,
                  textAlign: "center",
                  color: Colors.black,
                }}
              >
                {message}
              </Text>
            </Animated.View>
          </View>
        ) : (
          <ActivityIndicator size={"small"} color={Colors.black} />
        )}
      </View>

      <View>
        <PrimaryButton
          loading={loading}
          icon={icon}
          label={buttonLabel}
          onPress={onContinue}
        />
      </View>
    </ReusableBottomSheet>
  );
});

export default React.memo(SuccessBottomSheet);
