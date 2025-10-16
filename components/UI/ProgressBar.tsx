import React from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import Colors from '@/app/constants/Colors';

export const ProgressBar = React.memo(({ animatedStyle }: any) => (
  <View style={{ paddingHorizontal: 16, marginTop: 30 }}>
    <View
      style={{
        position: 'relative',
        borderRadius: 50,
        width: '90%',
        alignSelf: 'center',
        backgroundColor: Colors.gray,
        height: 8,
      }}
    >
      <Animated.View
        style={[
          animatedStyle,
          {
            position: 'absolute',
            height: 8,
            backgroundColor: Colors.black,
            borderRadius: 50,
          },
        ]}
      />
    </View>
  </View>
));