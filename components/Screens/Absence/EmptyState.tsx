import React from 'react';
import { View, Text } from 'react-native';
import Colors from '@/app/constants/Colors';
import { EmojiNormal } from 'iconsax-react-native';

export const EmptyState: React.FC = () => (
  <View style={{ height: '100%', justifyContent: 'center', alignItems: 'center' }}>
    <EmojiNormal variant="Bulk" size={64} color={Colors.black} />
    <Text style={{
      fontFamily: 'medium',
      fontSize: 14,
      marginTop: 10,
      textAlign: 'center',
      color: Colors.black,
    }}>
      You currently have no absences, {'\n'}your working status is active
    </Text>
  </View>
);