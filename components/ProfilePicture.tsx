import Colors from "@/app/constants/Colors";
import { colors } from "@/utils";
import { Profile } from "iconsax-react-native";
import React, { useMemo } from "react";
import { Text, View, StyleSheet } from "react-native";

// Define the props interface
interface ProfilePictureProps {
  firstName?: string;
  customWidth: number;
  customHeight: number;
  customFontSize: number;
  selectedColor?: string;
  customerColor?: string;
  employeeColor?: string;
  borderColor?: string;
  imageUrl?: string;
}

// Utility function to convert hex to RGBA
export const hexToRgba = (hex: string, opacity: number): string => {
  const bigint = parseInt(hex.slice(1), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r},${g},${b},${opacity})`;
};

// Predefined static styles
const styles = StyleSheet.create({
  container: {
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontFamily: "semiBold",
    textTransform: "uppercase",
  },
  iconContainer: {
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.gray,
  },
});

// Function to generate colors based on a letter
const generateColorFromLetter = (
  letter: string,
  selected?: string,
  customer?: string,
  employee?: string
) => {
  const colorToUse = selected || customer || employee;
  if (colorToUse) {
    const bgColorWithOpacity = hexToRgba(colorToUse, 0.18);
    return { fullColor: colorToUse, bgColorWithOpacity };
  }
  const index = letter.toUpperCase().charCodeAt(0) % colors.length;
  const fullColor = colors[index];
  const bgColorWithOpacity = hexToRgba(fullColor, 0.18);
  return { fullColor, bgColorWithOpacity };
};

// Memoized ProfilePicture component
export const ProfilePicture: React.FC<ProfilePictureProps> = React.memo(
  ({
    firstName,
    customWidth,
    customHeight,
    customFontSize,
    selectedColor,
    customerColor,
    employeeColor,
  }) => {
    // If no firstName, render the icon version
    if (!firstName) {
      return (
        <View
          style={[
            styles.iconContainer,
            { width: customWidth, height: customHeight },
          ]}
        >
          <Profile variant="Bold" size={20} color={Colors.black} />
        </View>
      );
    }

    // Get the first letter
    const firstLetter = firstName.charAt(0);

    // Memoize the color computation
    const { fullColor, bgColorWithOpacity } = useMemo(
      () =>
        generateColorFromLetter(
          firstLetter,
          selectedColor,
          customerColor,
          employeeColor
        ),
      [firstLetter, selectedColor, customerColor, employeeColor]
    );

    return (
      <View
        style={[
          styles.container,
          {
            width: customWidth,
            height: customHeight,
            backgroundColor: bgColorWithOpacity,
          },
        ]}
      >
        <Text
          style={[
            styles.text,
            { color: fullColor, fontSize: customFontSize },
          ]}
        >
          {firstLetter.toUpperCase()}
        </Text>
      </View>
    );
  }
);

ProfilePicture.displayName = "ProfilePicture";