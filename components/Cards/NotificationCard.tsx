import { View, Text, StyleSheet, Pressable } from "react-native";
import React from "react";
import { Notification } from "@/app/data/models";
import NotificationSwipeableRow from "../SwipeableRow/NotificationSwipeable";
import { NotificationBing } from "iconsax-react-native";
import { router } from "expo-router";
import moment from "moment";
import "dayjs/locale/en";
import Urls from "@/app/constants/Urls";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import { useAuth } from "@/app/AuthContext";

const NotificationCard = React.memo(
  ({ fetchData, item }: { fetchData: () => void; item: Notification }) => {

    const { authData, person } = useAuth();

    const handleReadNotification = async (id: string) => {
      try {
        const response = await fetch(
          `${Urls.backend}/notification?notificationId=${id}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${authData?.accessToken}`,
              "Tenant-Id": TenantConfig.tenantId,
            },
          }
        );
        if (response.ok) {
          fetchData();
        }
      } catch (error) {}
    };

    const handleDeleteNotification = async (id: string) => {
      try {
        const response = await fetch(
          `${Urls.backend}/notification?notificationId=${id}`,
          {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${authData?.accessToken}`,
              "Tenant-Id": TenantConfig.tenantId,
            },
          }
        );

        if (response.ok) {
          fetchData();
        }
      } catch (error) {}
    };

    const handleOpenNotification = (
      notificationId: string,
      appointmentId: string
    ) => {
      handleReadNotification(notificationId);
      router.push({
        pathname: "/appointment",
        params: { id: appointmentId },
      });
    };

    return (
      <NotificationSwipeableRow
        key={item.id}
        onDelete={() => handleDeleteNotification(item.id)}
      >
        <Pressable
          onPress={() => handleOpenNotification(item.id, item.appointmentId)}
        >
          <View style={styles.container}>
            <View style={styles.contentContainer}>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "flex-start",
                  flex: 1,
                }}
              >
                <View style={styles.iconContainer}>
                  <NotificationBing
                    variant="TwoTone"
                    size={18}
                    color={Colors.black}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      columnGap: 6,
                      marginBottom: 6,
                    }}
                  >
                    {!item.isRead && (
                      <View style={styles.notReadIndicator}></View>
                    )}

                    <Text
                      style={{
                        fontFamily: "medium",
                        fontSize: 12,
                        color: Colors.black + "9A",
                      }}
                    >
                      {moment(item.createdAt).locale("en").fromNow()}
                    </Text>
                  </View>
                  <Text
                    style={{
                      fontSize: 14,
                      color: Colors.black,
                      fontFamily: item.isRead ? "medium" : "semiBold",
                    }}
                  >
                    {item.message}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </Pressable>
      </NotificationSwipeableRow>
    );
  }
);

export default NotificationCard;

const styles = StyleSheet.create({
  container: {
    padding: 22,
    paddingVertical: 18,
    backgroundColor: Colors.white,
  },
  notReadIndicator: {
    width: 8,
    height: 8,
    backgroundColor: Colors.black,
    borderRadius: 100,
  },
  contentContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconContainer: {
    width: 50,
    height: 50,
    marginRight: 16,
    borderRadius: 50,
    backgroundColor: Colors.gray,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
});
