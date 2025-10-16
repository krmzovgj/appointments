import React, { Component } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { RectButton, Swipeable } from "react-native-gesture-handler";
import * as Haptics from "expo-haptics";
import { CloseCircle, TickCircle } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
import { Person, PersonRole } from "@/app/data/models";

interface SwipeableRowProps {
  date: string;
  startTime: string;
  children: React.ReactNode;
  person?: Person | null;
  isApproved?: boolean;
  isFinished?: boolean;
  onDecline?: () => void;
  onApprove?: () => void;
}

class AppointmentSwipeableRow extends Component<SwipeableRowProps> {
  private swipeableRow: { current: Swipeable | null } = { current: null };
  private scaleValueLeft = new Animated.Value(1); // Scale for left icon
  private scaleValueRight = new Animated.Value(1); // Scale for right icon
  private hasTriggeredLeftHaptic = false; // Track haptic for left swipe
  private hasTriggeredRightHaptic = false; // Track haptic for right swipe

  // Animate scale with spring effect
  private animateScale = (value: Animated.Value, toValue: number) => {
    Animated.spring(value, {
      toValue,
      friction: 6, // Lower friction for bouncier feel
      tension: 100, // Faster response
      useNativeDriver: true, // Offload to native thread
    }).start();
  };

  renderLeftActions = (
    progress: Animated.AnimatedInterpolation<number>,
    dragX: Animated.AnimatedInterpolation<number>
  ) => {
    const isValidDateTime = this.props.date && this.props.startTime;
    !isNaN(new Date(`${this.props.date}T${this.props.startTime}`).getTime());

    const currentDateTime = new Date();
    const appointmentDateTime = isValidDateTime
      ? new Date(`${this.props.date}T${this.props.startTime}`)
      : null;

    const oneHourInMs = 60 * 60 * 1000;
    const timeDifference = appointmentDateTime
      ? appointmentDateTime.getTime() - currentDateTime.getTime()
      : Infinity;

    const canCancel = timeDifference > oneHourInMs;

    if (
      this.props.isFinished === true ||
      (this.props.person?.role === PersonRole.CUSTOMER && !canCancel)
    ) {
      return null;
    }

    const trans = dragX.interpolate({
      inputRange: [0, 50, 100, 125],
      outputRange: [-20, 0, 0, 1],
      extrapolate: "clamp",
    });

    // Trigger scale and haptic when reaching threshold
    dragX.addListener(({ value }) => {
      if (value >= 125 && !this.hasTriggeredLeftHaptic) {
        this.animateScale(this.scaleValueLeft, 1.3);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); // Very soft haptic
        this.hasTriggeredLeftHaptic = true;
      } else if (value < 125 && this.hasTriggeredLeftHaptic) {
        this.animateScale(this.scaleValueLeft, 1);
        this.hasTriggeredLeftHaptic = false;
      }
    });

    return (
      <RectButton style={styles.leftAction} onPress={this.close}>
        <Animated.View
          style={[
            styles.actionContainer,
            {
              transform: [
                { translateX: trans },
                { scale: this.scaleValueLeft },
              ],
            },
          ]}
        >
          <CloseCircle size={24} variant="Bold" color="red" />
        </Animated.View>
      </RectButton>
    );
  };

  renderRightActions = (
    progress: Animated.AnimatedInterpolation<number>,
    dragX: Animated.AnimatedInterpolation<number>
  ) => {
    if (
      this.props.person?.role === PersonRole.CUSTOMER ||
      this.props.isApproved === true ||
      this.props.isFinished === true
    ) {
      return null;
    }

    const trans = dragX.interpolate({
      inputRange: [-125, -100, -50, 0],
      outputRange: [-1, 0, 0, 20],
      extrapolate: "clamp",
    });

    // Trigger scale and haptic when reaching threshold
    dragX.addListener(({ value }) => {
      if (value <= -125 && !this.hasTriggeredRightHaptic) {
        this.animateScale(this.scaleValueRight, 1.3);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); // Very soft haptic
        this.hasTriggeredRightHaptic = true;
      } else if (value > -125 && this.hasTriggeredRightHaptic) {
        this.animateScale(this.scaleValueRight, 1);
        this.hasTriggeredRightHaptic = false;
      }
    });

    return (
      <RectButton style={styles.rightAction} onPress={this.close}>
        <Animated.View
          style={[
            styles.actionContainer,
            {
              transform: [
                { translateX: trans },
                { scale: this.scaleValueRight },
              ],
            },
          ]}
        >
          <TickCircle size={24} variant="Bold" color={Colors.approved} />
        </Animated.View>
      </RectButton>
    );
  };

  handleLeftSwipe = () => {
    Haptics.selectionAsync();
    this.props.onDecline?.();
    this.close();
  };

  handleRightSwipe = () => {
    Haptics.selectionAsync();
    this.props.onApprove?.();
    this.close();
  };

  updateRef = (ref: Swipeable | null) => {
    this.swipeableRow.current = ref;
  };

  close = () => {
    this.swipeableRow.current?.close();
  };

  // Cleanup listeners to prevent memory leaks
  componentWillUnmount() {
    this.scaleValueLeft.removeAllListeners();
    this.scaleValueRight.removeAllListeners();
  }

  render() {
    const { children } = this.props;
    return (
      <Swipeable
        friction={1} // Lower friction for faster return
        ref={this.updateRef}
        leftThreshold={125}
        rightThreshold={125}
        overshootFriction={0.2}
        renderLeftActions={this.renderLeftActions}
        renderRightActions={this.renderRightActions}
        onSwipeableLeftOpen={this.handleLeftSwipe}
        onSwipeableRightOpen={this.handleRightSwipe}
      >
        {children}
      </Swipeable>
    );
  }
}

const styles = StyleSheet.create({
  leftAction: {
    flex: 1,
    backgroundColor: Colors.gray,
    justifyContent: "center",
    alignItems: "flex-start",
    paddingLeft: 40,
  },
  rightAction: {
    flex: 1,
    backgroundColor: Colors.gray,
    justifyContent: "center",
    alignItems: "flex-end",
    paddingRight: 40,
  },
  actionContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
});

export default React.memo(AppointmentSwipeableRow);
