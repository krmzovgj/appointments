import Colors from "@/app/constants/Colors";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import { Trash } from "iconsax-react-native";
import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

interface DeleteAccountBottomSheetProps {
  loading: boolean;
  closeAccountRef: any,
  onConfirm: () => void;
}

const DeleteAccountBottomSheet: React.FC<DeleteAccountBottomSheetProps> = ({
  loading,
  onConfirm,
  closeAccountRef
}) => {

  return (
    <ReusableBottomSheet
      ref={closeAccountRef}
      snapPoints={["45%"]}
      backdropPressBehavior="close"
    >
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Trash color={Colors.cancel} variant="TwoTone" size={34} />
          </View>
          <Text style={styles.title}>Close account</Text>
          <Text style={styles.description}>
            Are you sure you want to delete your profile? This action is irreversible.
          </Text>
        </View>
        <View style={styles.buttonContainer}>
          <Pressable onPress={() => closeAccountRef.current?.close()} style={styles.cancelButton}>
            <Text style={styles.buttonText}>No</Text>
          </Pressable>
          <Pressable onPress={onConfirm} style={styles.confirmButton}>
            {loading ? (
              <ActivityIndicator size="small" color={Colors.white} />
            ) : (
              <Text style={styles.buttonTextConfirm}>Close</Text>
            )}
          </Pressable>
        </View>
      </View>
    </ReusableBottomSheet>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    justifyContent: "space-between",
  },
  content: {
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  iconContainer: {
    width: 85,
    height: 85,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.gray,
    borderRadius: 50,
  },
  title: {
    fontFamily: "semiBold",
    color: Colors.black,
    textAlign: "center",
    fontSize: 20,
    marginTop: 20,
  },
  description: {
    marginTop: 12,
    fontFamily: "medium",
    textAlign: "center",
    fontSize: 13,
    color: Colors.black + "9A",
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
    marginTop: 14,
  },
  cancelButton: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
    borderRadius: 50,
    flex: 1,
    backgroundColor: Colors.gray,
  },
  confirmButton: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
    borderRadius: 50,
    flex: 1,
    backgroundColor: Colors.black,
  },
  buttonText: {
    fontFamily: "medium",
    color: Colors.black,
  },
  buttonTextConfirm: {
    fontFamily: "medium",
    color: Colors.white,
  },
});

export default React.memo(DeleteAccountBottomSheet);