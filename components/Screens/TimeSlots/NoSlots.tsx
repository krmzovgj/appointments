import React from 'react';
import { View, Text } from 'react-native';
import { EmojiNormal } from 'iconsax-react-native';
import Colors from '@/app/constants/Colors';

export const NoSlotsMessage = React.memo(({ message, selectedDate }: any) => (
  <View
    style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    }}
  >
    <EmojiNormal variant="Bulk" size={72} color={Colors.black} />
    <Text
      style={{
        fontFamily: 'medium',
        marginTop: 10,
        color: Colors.black,
        textAlign: 'center',
      }}
    >
      {message || (
        <>
          Currently, there is no available time {"\n"}for the selected date{" "}
          <Text style={{ fontFamily: 'semiBold' }}>{selectedDate}</Text>
        </>
      )}
    </Text>
  </View>
));