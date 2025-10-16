import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import Colors from '@/app/constants/Colors';
import { Add } from 'iconsax-react-native';

interface AddCustomDayButtonProps {
  onPress: () => void;
}

export const AddCustomDayButton: React.FC<AddCustomDayButtonProps> = React.memo(({ onPress }) => (
  <Pressable onPress={onPress} style={styles.container}>
    <Text style={styles.text}>Add custom day</Text>
    <Add variant="Linear" size={20} color={Colors.primary} />
  </Pressable>
));

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row-reverse',
    borderStyle: 'dashed',
    borderWidth: 1,
    columnGap: 8,
    borderColor: Colors.black + '4A',
    borderRadius: 26,
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 22,
    alignItems: 'center',
  },
  text: {
    fontFamily: 'medium',
    color: Colors.black,
  },
});