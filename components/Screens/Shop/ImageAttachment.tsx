import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Add, DocumentUpload } from 'iconsax-react-native';
import Colors from '@/app/constants/Colors';
import { Image } from 'expo-image';
import PrimaryButton from '@/components/Buttons/PrimaryButton';

const MemoizedPrimaryButton = React.memo(PrimaryButton);

interface ImageAttachmentSheetProps {
  image: string | null;
  uploading: boolean;
  onClose: () => void;
  onUpload: () => void;
  productName?: string;
}

const ImageAttachmentSheet: React.FC<ImageAttachmentSheetProps> = ({
  image,
  uploading,
  onClose,
  onUpload,
}) => {
  return (
    <View style={styles.imageSheetContainer}>
      <View style={styles.imageSheetHeader}>
        <Text style={styles.sheetTitle}>Attach Image</Text>
        <Pressable onPress={onClose}>
          <View style={styles.closeButton}>
            <Add
              variant="Linear"
              size={20}
              color={Colors.black}
              style={{ transform: [{ rotate: '-45deg' }] }}
            />
          </View>
        </Pressable>
      </View>
      {image && (
        <View style={styles.imagePreview}>
          <Image
            source={{ uri: image }}
            contentFit="cover"
            style={styles.previewImage}
          />
        </View>
      )}
      <MemoizedPrimaryButton
        loading={uploading}
        icon={
          <DocumentUpload
            size={18}
            color={Colors.primary}
            variant="TwoTone"
          />
        }
        label="Attach"
        onPress={onUpload}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  imageSheetContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  imageSheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sheetTitle: {
    color: Colors.black,
    fontFamily: 'medium',
    fontSize: 18,
  },
  closeButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 34,
    height: 34,
    backgroundColor: Colors.gray,
    borderRadius: 50,
  },
  imagePreview: {
    position: 'relative',
    padding: 3,
    marginTop: 20,
    flex: 1,
    borderRadius: 28,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.gray,
  },
  previewImage: {
    width: '100%',
    height: '100%',
    borderRadius: 23,
  },
});

export default React.memo(ImageAttachmentSheet);