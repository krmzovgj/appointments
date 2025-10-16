import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import { PersonRole } from "@/app/data/models";
import { removeToken } from "@/utils";
import { router } from "expo-router";
import {
  ArrowRight,
  CalendarAdd,
  Direct,
  Edit,
  Information,
  LogoutCurve,
  NotificationBing,
  ShoppingCart,
  TimerPause,
  Verify,
} from "iconsax-react-native";
import React, { useCallback } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import Constants from "expo-constants";

interface MenuSectionProps {
  onOpenEmailStatus: () => void;
}

const MenuSection = React.memo(({ onOpenEmailStatus }: MenuSectionProps) => {
  const { person, clearAuthData, authData } = useAuth();

  const handleSignOut = useCallback(() => {
    Alert.alert("Log out", "Log out of your account?", [
      { text: "Cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: async () => {
          removeToken();
          clearAuthData();
          router.replace("/(auth)");
        },
      },
    ]);
  }, [clearAuthData]);

  return (
    <>
      <View
        style={{
          backgroundColor: Colors.gray,
          borderRadius: 28,
          marginTop: 16,
        }}
      >
        <Pressable
          onPress={() => router.push("/(authenticated)/(tabs)/appointments")}
        >
          <View
            style={[
              styles.profileItemContainer,
              { borderBottomWidth: 1, borderBottomColor: Colors.black + "0A" },
            ]}
          >
            <View style={styles.profileItemSubContainer}>
              <View style={styles.profileIconContainer}>
                <Direct variant="TwoTone" size={26} color={Colors.black} />
              </View>
              <View style={{ marginLeft: 18 }}>
                <Text style={styles.subLabel}>My Agenda</Text>
                <Text style={styles.label}>Appointments</Text>
              </View>
            </View>
            <ArrowRight variant="TwoTone" size={18} color={Colors.black} />
          </View>
        </Pressable>

        <Pressable onPress={() => router.push("/select-employee")}>
          <View
            style={[
              styles.profileItemContainer,
              {
                borderBottomWidth: 1,
                borderBottomColor: Colors.black + "0A",
              },
            ]}
          >
            <View style={styles.profileItemSubContainer}>
              <View style={styles.profileIconContainer}>
                <CalendarAdd variant="TwoTone" size={26} color={Colors.black} />
              </View>
              <View style={{ marginLeft: 18 }}>
                <Text style={styles.subLabel}>Appointment</Text>
                <Text style={styles.label}>Create New</Text>
              </View>
            </View>
            <ArrowRight variant="TwoTone" size={18} color={Colors.black} />
          </View>
        </Pressable>

        <Pressable onPress={() => router.push("/notifications")}>
          <View
            style={[
              styles.profileItemContainer,
              {
                borderBottomWidth: 1,
                borderBottomColor: Colors.black + "0A",
              },
            ]}
          >
            <View style={styles.profileItemSubContainer}>
              <View style={styles.profileIconContainer}>
                <NotificationBing
                  variant="TwoTone"
                  size={26}
                  color={Colors.black}
                />
              </View>
              <View style={{ marginLeft: 18 }}>
                <Text style={styles.subLabel}>Updates</Text>
                <Text style={styles.label}>Notifications</Text>
              </View>
            </View>
            <ArrowRight variant="TwoTone" size={18} color={Colors.black} />
          </View>
        </Pressable>

        <Pressable onPress={() => router.push("/shop")}>
          <View style={[styles.profileItemContainer]}>
            <View style={styles.profileItemSubContainer}>
              <View style={styles.profileIconContainer}>
                <ShoppingCart
                  variant="TwoTone"
                  size={26}
                  color={Colors.black}
                />
              </View>
              <View style={{ marginLeft: 18 }}>
                <Text style={styles.subLabel}>Shop</Text>
                <Text style={styles.label}>Our Products</Text>
              </View>
            </View>
            <ArrowRight variant="TwoTone" size={18} color={Colors.black} />
          </View>
        </Pressable>
      </View>

      <View
        style={{
          backgroundColor: Colors.gray,
          marginTop: 16,
          borderRadius: 28,
        }}
      >
        <Pressable
          onPress={() =>
            router.push("/(authenticated)/(shared)/edit-profile")
          }
        >
          <View
            style={[
              styles.profileItemContainer,
              { borderBottomWidth: 1, borderBottomColor: Colors.black + "0A" },
            ]}
          >
            <View style={styles.profileItemSubContainer}>
              <View style={styles.profileIconContainer}>
                <Edit variant="TwoTone" size={26} color={Colors.black} />
              </View>
              <View style={{ marginLeft: 18 }}>
                <Text style={styles.subLabel}>My Profile</Text>
                <Text style={styles.label}>Edit Profile</Text>
              </View>
            </View>
            <ArrowRight variant="TwoTone" size={18} color={Colors.black} />
          </View>
        </Pressable>

        {person?.role === PersonRole.CUSTOMER ? null : (
          <Pressable onPress={() => router.push("/(authenticated)/absence")}>
            <View
              style={[
                styles.profileItemContainer,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: Colors.black + "0A",
                },
              ]}
            >
              <View style={styles.profileItemSubContainer}>
                <View style={styles.profileIconContainer}>
                  <TimerPause
                    variant="TwoTone"
                    size={26}
                    color={Colors.black}
                  />
                </View>
                <View style={{ marginLeft: 18 }}>
                  <Text style={styles.subLabel}>Off-duty</Text>
                  <Text style={styles.label}>Absence</Text>
                </View>
              </View>
              <ArrowRight variant="TwoTone" size={18} color={Colors.black} />
            </View>
          </Pressable>
        )}

        <Pressable onPress={onOpenEmailStatus}>
          <View
            style={[
              styles.profileItemContainer,
              { borderBottomWidth: 1, borderBottomColor: Colors.black + "0A" },
            ]}
          >
            <View style={styles.profileItemSubContainer}>
              <View style={styles.profileIconContainer}>
                {person?.emailVerified ? (
                  <Verify variant="Bold" size={26} color={Colors.primary} />
                ) : (
                  <Information
                    variant="Bold"
                    size={26}
                    color={Colors.created}
                  />
                )}
              </View>
              <View style={{ marginLeft: 18 }}>
                <Text style={styles.subLabel}>Email status</Text>
                <Text style={styles.label}>Verification</Text>
              </View>
            </View>
            <ArrowRight variant="TwoTone" size={18} color={Colors.black} />
          </View>
        </Pressable>

        <Pressable onPress={handleSignOut}>
          <View style={[styles.profileItemContainer]}>
            <View style={styles.profileItemSubContainer}>
              <View
                style={[
                  styles.profileIconContainer,
                ]}
              >
                <LogoutCurve variant="Bold" size={26} color={Colors.cancel} />
              </View>
              <View style={{ marginLeft: 18 }}>
                <Text style={styles.subLabel}>Log out of account</Text>
                <Text style={styles.label}>Log out</Text>
              </View>
            </View>
            <ArrowRight variant="TwoTone" size={18} color={Colors.black} />
          </View>
        </Pressable>
      </View>

      <Text style={{color: Colors.black, fontFamily: "medium", alignSelf: "center", marginTop: 30,}}>v{Constants.expoConfig?.version}</Text>
    </>
  );
});

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 16,
    marginLeft: 4,
    marginBottom: 10,
  },
  profileItemContainer: {
    padding: 14,
    paddingHorizontal: 20,
    justifyContent: "space-between",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  profileItemSubContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
  },
  profileIconContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
  },
  label: {
    fontFamily: "medium",
    fontSize: 15,
    marginTop: 2,
    color: Colors.black,
    textTransform: "capitalize",
  },
  subLabel: {
    fontFamily: "medium",
    textTransform: "capitalize",
    fontSize: 12,
    color: Colors.black + "8A",
  },
});

export default React.memo(MenuSection);
