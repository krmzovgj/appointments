import Colors from "@/app/constants/Colors";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import React, { forwardRef } from "react";
import { TouchableWithoutFeedback, Keyboard, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ReusableBottomSheetProps = {
  snapPoints: string[] | number[];
  children: React.ReactNode;
  onChange?: (index: number) => void;
  onClose?: () => void;
  backdropPressBehavior?: "close" | "none";
  backgroundStyle?: object;
  handleIndicatorStyle?: object;
  enablePanDownToClose?: boolean;
  customPadding?: number;
  enableDynamicSizing?: boolean;
  detached?: boolean;
  index?: number;
  enableOverDrag?: boolean;
  hideBackdrop?: boolean;
};

const ReusableBottomSheet = forwardRef<BottomSheet, ReusableBottomSheetProps>(
  (
    {
      snapPoints,
      children,
      onChange,
      enableOverDrag,
      onClose,
      backdropPressBehavior = "none",
      backgroundStyle = { backgroundColor: Colors.white, borderRadius: 32 },
      handleIndicatorStyle = { backgroundColor: Colors.black },
      enablePanDownToClose,
      customPadding,
      enableDynamicSizing,
      detached,
      index,
      hideBackdrop,
    },
    ref
  ) => {
    const insets = useSafeAreaInsets();

    return (
      <BottomSheet
        enableOverDrag={enableOverDrag ?? false}
        animationConfigs={{
          damping: 30,
          stiffness: 400,
          mass: 1,
          overshootClamping: false,
          restSpeedThreshold: 0.1,
          restDisplacementThreshold: 0.1,
        }}
        detached={detached ?? false}
        style={{ marginHorizontal: detached ? 14 : 0 }}
        bottomInset={
          detached ? (Platform.OS === "android" ? 20 : insets.bottom) : 0
        }
        enableDynamicSizing={enableDynamicSizing}
        ref={ref}
        index={index ?? -1}
        enablePanDownToClose={enablePanDownToClose ?? true}
        snapPoints={snapPoints}
        onChange={onChange}
        backdropComponent={
          hideBackdrop
            ? undefined
            : (props) => (
                <BottomSheetBackdrop
                  {...props}
                  pressBehavior={backdropPressBehavior}
                  disappearsOnIndex={-1}
                />
              )
        }
        handleIndicatorStyle={handleIndicatorStyle}
        backgroundStyle={
          hideBackdrop
            ? { borderRadius: 32, backgroundColor: Colors.gray }
            : {
                backgroundColor: Colors.white,
                borderRadius: 32,
              }
        }
        onClose={onClose}
      >
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
          <BottomSheetView
            style={{
              paddingHorizontal:
                customPadding !== undefined ? customPadding : 20,
              flex: 1,

              paddingBottom: detached
                ? 10
                : Platform.OS === "android"
                  ? 20
                  : insets.bottom,
            }}
          >
            {children}
          </BottomSheetView>
        </TouchableWithoutFeedback>
      </BottomSheet>
    );
  }
);

export default React.memo(ReusableBottomSheet);
