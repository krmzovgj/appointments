import { View, Text, Image, StyleSheet } from "react-native";
import React from "react";
import { ArrowRight, ExportCircle } from "iconsax-react-native";
import { Employee } from "@/app/data/models";
import { ProfilePicture } from "../ProfilePicture";
import { Pressable } from "react-native";
import Colors from "@/app/constants/Colors";

const EmployeeCard = React.memo(
  ({
    item,
    onLongPress,
    openProfile,
    background,
  }: {
    item: Employee;
    onLongPress?: () => void;
    openProfile?: () => void;
    background?: string;
  }) => {
    return (
      <Pressable
        onLongPress={onLongPress}
        onPress={openProfile}
        style={[
          styles.card,
          {
            backgroundColor: Colors.gray,
          },
        ]}
      >
        <View style={styles.container}>
          {!item.imageUrl && (
            <ProfilePicture
              customWidth={46}
              customHeight={46}
              borderColor={Colors.black + "0A"}
              employeeColor={item.profileColor}
              firstName={item.firstName}
              customFontSize={18}
              imageUrl={item.imageUrl}
            />
          )}

          {item.imageUrl && (
            <View style={styles.imageContainer}>
              <Image style={styles.image} source={{ uri: item.imageUrl }} />
            </View>
          )}

          <View style={styles.detailsContainer}>
            <View>
              <Text style={styles.roleText}>
                {item.store.type.employeeSingular}
              </Text>
              <Text style={styles.nameText}>
                {item.firstName} {item.lastName}
              </Text>
            </View>

            <ExportCircle size={20} variant="TwoTone" color={Colors.black} />
          </View>
        </View>
      </Pressable>
    );
  }
);

export default EmployeeCard;

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 18,
    backgroundColor: Colors.gray,
    borderRadius: 28,
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  placeholder: {
    backgroundColor: "white",
    borderRadius: 50,
    width: 48,
    height: 48,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    borderWidth: 2,
    borderColor: Colors.black + "0A",
    padding: 2,
    borderRadius: 50,
  },
  image: {
    backgroundColor: Colors.white,
    borderRadius: 50,
    width: 48,
    height: 48,
  },
  detailsContainer: {
    display: "flex",
    paddingHorizontal: 16,
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
  },
  roleText: {
    textTransform: "uppercase",
    fontFamily: "medium",
    color: Colors.black + "9A",
    fontSize: 12,
  },
  nameText: {
    fontFamily: "medium",
    marginTop: 1,
    color: Colors.black,
    fontSize: 16,
  },
});
