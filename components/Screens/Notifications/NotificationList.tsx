import React from "react";
import {
  View,
  Text,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import { FlashList } from "@shopify/flash-list";
import { ArrowDown, DirectNotification, Star } from "iconsax-react-native";
import NotificationCard from "@/components/Cards/NotificationCard";
import Colors from "@/app/constants/Colors";
import Animated, { FadeIn } from "react-native-reanimated";
import { Notification } from "@/app/data/models";

interface NotificationsListProps {
  loading: boolean;
  filterType: string;
  hasNextPage: boolean | undefined;
  notifications: Notification[] | undefined;
  newNotifications: Notification[] | undefined;
  refreshing: boolean;
  loadingMore: boolean;
  onRefresh: () => void;
  onLoadMore: () => void;
  onFetchData: () => void;
}

const NotificationsList: React.FC<NotificationsListProps> = ({
  loading,
  filterType,
  notifications,
  hasNextPage,
  newNotifications,
  refreshing,
  loadingMore,
  onRefresh,
  onLoadMore,
  onFetchData,
}) => {
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator color={Colors.black} size={"small"} />
      </View>
    );
  }

  return (
    <Animated.View entering={FadeIn} style={{ flexGrow: 1 }}>
      {(filterType === "all" && notifications?.length === 0) ||
      (filterType === "new" && newNotifications?.length === 0) ? (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          {filterType === "new" ? (
            <Star variant="Bold" size={56} color={Colors.black} />
          ) : (
            <DirectNotification variant="Bold" size={56} color={Colors.black} />
          )}

          <View style={{ marginTop: 12, alignItems: "center" }}>
            <Text style={{ fontFamily: "medium", color: Colors.black }}>
              You have no
            </Text>
            <Text style={{ fontFamily: "medium", color: Colors.black }}>
              {filterType === "new"
                ? "unread notifications"
                : "notifications right now"}
            </Text>
          </View>
        </View>
      ) : (
        <FlashList
          estimatedItemSize={91}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => (
            <View
              style={{
                width: "80%",
                alignSelf: "flex-end",
                height: 1,
                backgroundColor: Colors.black + "0A",
              }}
            />
          )}
          data={filterType === "new" ? newNotifications : notifications}
          keyExtractor={(item: Notification, index) => `${item?.id}-${index}`}
          renderItem={({ item }) => (
            <NotificationCard fetchData={onFetchData} item={item} />
          )}
          ListFooterComponent={() =>
            loadingMore ? (
              <ActivityIndicator size="small" />
            ) : (
              <>
                {hasNextPage && (
                  <TouchableOpacity
                    style={{
                      alignSelf: "center",
                      flexDirection: "row",
                      alignItems: "center",
                      marginTop: 20,
                      marginBottom: 30,
                      columnGap: 6,
                    }}
                    onPress={onLoadMore}
                  >
                    <Text
                      style={{
                        fontSize: 15,
                        color: Colors.black,
                        fontFamily: "medium",
                      }}
                    >
                      Load more
                    </Text>
                    <ArrowDown
                      variant="TwoTone"
                      size={17}
                      color={Colors.primary}
                    />
                  </TouchableOpacity>
                )}
              </>
            )
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.black}
            />
          }
        />
      )}
    </Animated.View>
  );
};

export default NotificationsList;
