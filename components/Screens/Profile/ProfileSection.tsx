import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import Colors from "@/app/constants/Colors";
import { ProfilePicture } from "@/components/ProfilePicture";
import { BlurView } from "expo-blur";
import { ColorSwatch } from "iconsax-react-native";

interface ProfileSectionProps {
  firstName?: string;
  lastName?: string;
  email?: string;
  profileColor?: string;
  selectedColor?: string;
  imageUrl?: string;
  onColorPress: () => void;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({
  firstName,
  lastName,
  email,
  profileColor,
  selectedColor,
  imageUrl,
  onColorPress,
}) => (
  <View style={styles.container}>
    <Pressable onPress={onColorPress} style={styles.profileContainer}>
      <ProfilePicture
        firstName={firstName}
        customWidth={100}
        customHeight={100}
        customFontSize={38}
        customerColor={profileColor}
        selectedColor={selectedColor}
        borderColor={Colors.gray}
        imageUrl={imageUrl}
      />
      <View style={styles.colorOverlay}>
        <BlurView intensity={10} style={styles.blurView}>
          <ColorSwatch variant="Bold" size={16} color={Colors.black} />
        </BlurView>
      </View>
    </Pressable>
    <Text style={styles.name}>
      {firstName} {lastName}
    </Text>
    <Text style={styles.email}>{email}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    display: "flex",
    alignItems: "center",
  },
  profileContainer: {
    position: "relative",
    borderRadius: 50,
    alignSelf: "center",
    overflow: "hidden",
  },
  colorOverlay: {
    bottom: 0,
    position: "absolute",
    display: "flex",
    alignItems: "center",
    backgroundColor: "#28292D10",
    justifyContent: "center",
    width: 100,
    height: "45%",
  },
  blurView: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#28292D10",
    justifyContent: "center",
    width: 100,
    height: "100%",
  },
  name: {
    marginTop: 16,
    fontFamily: "semiBold",
    fontSize: 22,
    color: Colors.black,
  },
  email: {
    marginTop: 2,
    fontFamily: "medium",
    fontSize: 14,
    color: Colors.black + "8A",
  },
});

export default React.memo(ProfileSection);