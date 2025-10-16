import Colors from '@/app/constants/Colors';
import globlaStyle from '@/globlaStyle';
import { ArrowRight, Edit, Trash } from 'iconsax-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface ProductSettingsSheetProps {
  productName: string;
  onEdit: () => void;
  onDelete: () => void;
}

const ProductSettingsSheet: React.FC<ProductSettingsSheetProps> = ({
  productName,
  onEdit,
  onDelete,
}) => {
  return (
    <View style={styles.settingsSheet}>
      <View style={globlaStyle.bottomSheetTitle}>
        <Text style={styles.productName}>{productName}</Text>
      </View>
      <Pressable onPress={onEdit} style={styles.sheetOption}>
        <View
          style={[
            globlaStyle.bottomSheetActionContainer,
            styles.sheetBorder,
          ]}
        >
          <View style={globlaStyle.bottomSheetIcon}>
            <Edit size={20} variant="Bulk" color={Colors.black} />
          </View>
          <View style={globlaStyle.bottomSheetItemText}>
            <Text style={styles.sheetText}>Edit</Text>
            <ArrowRight variant="TwoTone" color={Colors.black} size={16} />
          </View>
        </View>
      </Pressable>
      <Pressable onPress={onDelete} style={styles.sheetOption}>
        <View style={globlaStyle.bottomSheetActionContainer}>
          <View style={globlaStyle.bottomSheetIcon}>
            <Trash size={20} variant="Bulk" color="red" />
          </View>
          <View style={globlaStyle.bottomSheetItemText}>
            <Text style={styles.sheetText}>Delete</Text>
            <ArrowRight variant="TwoTone" color={Colors.black} size={16} />
          </View>
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  settingsSheet: { flex: 1 },
  productName: {
    fontFamily: 'medium',
    color: Colors.black,
  },
  sheetOption: { flex: 1 },
  sheetBorder: {
    borderBottomColor: Colors.black + '0A',
    borderBottomWidth: 1,
  },
  sheetText: {
    fontFamily: 'medium',
    marginLeft: 14,
    color: Colors.black,
  },
});

export default React.memo(ProductSettingsSheet);