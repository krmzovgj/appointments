import React, { Component } from 'react';
import { Animated as RNAnimated, StyleSheet, View } from 'react-native';
import { RectButton, Swipeable } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { Trash } from 'iconsax-react-native';
import Colors from '@/app/constants/Colors';

interface SwipeableRowProps {
  children: React.ReactNode;
  onDelete?: () => void;
}

class NotificationSwipeableRow extends Component<SwipeableRowProps> {
  private swipeableRow: { current: Swipeable | null } = { current: null };
  private scaleValueRight = new RNAnimated.Value(1); // Scale for right icon
  private hasTriggeredRightHaptic = false; // Track haptic for right swipe

  // Animate scale with spring effect
  private animateScale = (value: RNAnimated.Value, toValue: number) => {
    RNAnimated.spring(value, {
      toValue,
      friction: 6, // Lower friction for bouncier feel
      tension: 100, // Faster response
      useNativeDriver: true, // Offload to native thread
    }).start();
  };

  renderRightActions = (
    _progress: RNAnimated.AnimatedInterpolation<number>,
    dragX: RNAnimated.AnimatedInterpolation<number>
  ) => {
    const trans = dragX.interpolate({
      inputRange: [-150, -100, -50, 0],
      outputRange: [-1, 0, 0, 20],
      extrapolate: 'clamp',
    });

    // Trigger scale and haptic when reaching threshold
    dragX.addListener(({ value }) => {
      if (value <= -150 && !this.hasTriggeredRightHaptic) {
        this.animateScale(this.scaleValueRight, 1.3);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); // Very soft haptic
        this.hasTriggeredRightHaptic = true;
      } else if (value > -150 && this.hasTriggeredRightHaptic) {
        this.animateScale(this.scaleValueRight, 1);
        this.hasTriggeredRightHaptic = false;
      }
    });

    return (
      <RectButton style={styles.rightAction} onPress={this.close}>
        <RNAnimated.View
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
          <Trash size={24} variant="Bold" color="red" />
        </RNAnimated.View>
      </RectButton>
    );
  };

  handleSwipeRight = () => {
    Haptics.selectionAsync();
    this.props.onDelete?.();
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
    this.scaleValueRight.removeAllListeners();
  }

  render() {
    const { children } = this.props;
    return (
      <Swipeable
        ref={this.updateRef}
        rightThreshold={150}
        renderRightActions={this.renderRightActions}
        onSwipeableRightOpen={this.handleSwipeRight}
      >
        {children}
      </Swipeable>
    );
  }
}

const styles = StyleSheet.create({
  rightAction: {
    flex: 1,
    backgroundColor: Colors.gray,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 40,
  },
  actionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default React.memo(NotificationSwipeableRow);