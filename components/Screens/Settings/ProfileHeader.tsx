import React from "react";
import { View, Text, Pressable, StyleSheet, Platform } from "react-native";
import { ArrowRight, Information, Verify } from "iconsax-react-native";
import { router } from "expo-router";
import { ProfilePicture } from "@/components/ProfilePicture";
import Colors from "@/app/constants/Colors";
import { useAuth } from "@/app/AuthContext";

const ProfileHeader = React.memo(() => {
  const { person } = useAuth();

  return (
    <Pressable
      onPress={() => router.push("/(authenticated)/(shared)/edit-profile")}
    >
      <View style={[styles.profileItemContainer, { flex: 1 }]}>
        <View style={[styles.profileItemSubContainer, { flex: 1 }]}>
          <ProfilePicture
            customerColor={person?.profileColor}
            firstName={person?.firstName}
            customWidth={52}
            customHeight={52}
            customFontSize={20}
            imageUrl={person?.imageUrl}
            borderColor={Colors.gray}
          />
          <View style={{ marginLeft: 18, flex: 1 }}>
            <Text
              style={{
                fontSize: 20,
                color: Colors.black,
                fontFamily: "medium",
              }}
            >
              {person?.firstName} {person?.lastName}
            </Text>
            <View
              style={{
                marginTop: 1,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Text
                style={{ fontFamily: "medium", color: Colors.black + "8A" }}
              >
                {person?.email}
              </Text>
              {!person?.emailVerified ? (
                <Information
                  style={{ marginLeft: 4 }}
                  color={Colors.created}
                  size={14}
                  variant="Bulk"
                />
              ) : (
                <Verify
                  size={14}
                  color={Colors.primary}
                  style={{ marginLeft: 4 }}
                  variant="Bold"
                />
              )}
            </View>
          </View>
        </View>
        <ArrowRight variant="TwoTone" size={18} color={Colors.black} />
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  profileItemContainer: {
    backgroundColor: Colors.gray,
    padding: 14,
    marginTop: 20,
    paddingRight: 20,

    borderRadius: 26,
    justifyContent: "space-between",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  profileItemSubContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
});

export default ProfileHeader;
