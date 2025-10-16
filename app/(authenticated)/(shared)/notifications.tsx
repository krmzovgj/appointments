import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Notification } from "@/app/data/models";
import FilterButtons from "@/components/Screens/Notifications/FilterButtons";
import NotificationsList from "@/components/Screens/Notifications/NotificationList";
import PushNotificationBottomSheet from "@/components/Screens/Notifications/PushNotifications";
import SettingsBottomSheet from "@/components/Screens/Notifications/Settings";
import globlaStyle from "@/globlaStyle";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Haptics from "expo-haptics";
import * as Notifications from "expo-notifications";
import { router, Stack, useFocusEffect } from "expo-router";
import { ArrowLeft, Setting2 } from "iconsax-react-native";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Alert,
  Platform,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface NotificationState {
  totalElements: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
  hasNextPage: boolean;
  elements: Notification[];
  totalUnreadNotifications: number;
}

async function registerForPushNotificationsAsync() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: Colors.gray,
      sound: "default",
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ??
      Constants?.easConfig?.projectId;
    try {
      const pushTokenString = (
        await Notifications.getExpoPushTokenAsync({ projectId })
      ).data;
      return pushTokenString;
    } catch (e) {
      alert(`${e}`);
    }
  } else {
    alert("Must use physical device for push notifications");
  }
}

const NotificationsPage: React.FC = () => {
  const { person, authData } = useAuth();
  const notificationPremissionRef = useRef<BottomSheet>(null);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingToken, setLoadingToken] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filterType, setFilterType] = useState("all");
  const [notifications, setNotifications] = useState<NotificationState | null>(
    null
  );
  const [pageNumber, setPageNumber] = useState(0);
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const responseListener = useRef<Notifications.Subscription | undefined>();

  const fetchNotifications = useCallback(
    async (
      skipLoading: boolean,
      pageNumber: number,
      pageSize: number,
      controller: AbortController
    ) => {
      try {
        if (!skipLoading) setLoading(true);
        setPageNumber(pageNumber);
        const response = await fetch(
          `${Urls.backend}/notification?personId=${person?.id}&pageNumber=${pageNumber}&pageSize=${pageSize}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${authData?.accessToken}`,
              "TENANT-ID": TenantConfig.tenantId,
            },
            signal: controller.signal,
          }
        );
        if (response.ok) {
          const data = await response.json();
          setNotifications((prev) => ({
            ...data,
            elements:
              pageNumber === 0
                ? data.elements
                : [...(prev?.elements || []), ...data.elements],
          }));
        }
      } catch (error) {
      } finally {
        setLoading(false);
      }
    },
    [authData?.accessToken, person?.id]
  );

  const newNotifications = useMemo(
    () =>
      notifications?.elements.filter((notification) => !notification.isRead),
    [notifications]
  );

  useFocusEffect(
    useCallback(() => {
      const timer = setTimeout(() => {
        if (!person?.expoPushToken) notificationPremissionRef.current?.expand();
      }, 500);
      return () => clearTimeout(timer); // Cleanup timer on unmount or refocus
    }, [person])
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchNotifications(false, 0, 10, controller);
    return () => controller.abort(); // Cleanup fetch on unmount
  }, [fetchNotifications]);

  const loadMoreNotifications = useCallback(() => {
    const controller = new AbortController();
    setLoadingMore(true);
    if (notifications?.hasNextPage) {
      fetchNotifications(true, pageNumber + 1, 10, controller).finally(() => {
        setLoadingMore(false);
      });
    }
    return () => controller.abort(); // Cleanup fetch on unmount
  }, [notifications?.hasNextPage, pageNumber, fetchNotifications]);

  const deleteAll = useCallback(async () => {
    if ((notifications?.elements ?? []).length === 0) return;
    Alert.alert(
      "Notifications",
      "Do you want to delete all the notifications?",
      [
        { text: "No", style: "default" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            const controller = new AbortController();
            try {
              const response = await fetch(`${Urls.backend}/notification`, {
                method: "DELETE",
                headers: {
                  Authorization: `Bearer ${authData?.accessToken}`,
                  "TENANT-ID": TenantConfig.tenantId,
                },
                signal: controller.signal,
              });
              if (response.ok) {
                await fetchNotifications(true, 0, 10, controller);
                bottomSheetRef.current?.close();
              }
            } catch (error) {}
            return () => controller.abort(); // Cleanup fetch on unmount
          },
        },
      ]
    );
  }, [notifications?.elements, authData?.accessToken, fetchNotifications]);

  const readAll = useCallback(async () => {
    if (newNotifications?.length === 0) return;
    const controller = new AbortController();
    try {
      const response = await fetch(`${Urls.backend}/notification`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${authData?.accessToken}`,
          "TENANT-ID": TenantConfig.tenantId,
        },
        signal: controller.signal,
      });
      if (response.ok) {
        await fetchNotifications(true, 0, 10, controller);
        bottomSheetRef.current?.close();
      }
    } catch (error) {}
    return () => controller.abort(); // Cleanup fetch on unmount
  }, [newNotifications?.length, authData?.accessToken, fetchNotifications]);

  const handleRefresh = useCallback(async () => {
    const controller = new AbortController();
    setRefreshing(true);
    try {
      await fetchNotifications(false, 0, 10, controller);
    } catch (error) {
    } finally {
      setRefreshing(false);
    }
    return () => controller.abort(); // Cleanup fetch on unmount
  }, [fetchNotifications]);

  const openBottomSheet = useCallback(() => {
    bottomSheetRef.current?.expand();
    Haptics.selectionAsync();
  }, []);

  const handleRegisterForPushNotifications = useCallback(async () => {
    setLoadingToken(true);
    try {
      const token = await registerForPushNotificationsAsync();
      setExpoPushToken(token ?? "");
      responseListener.current =
        Notifications.addNotificationResponseReceivedListener(() => {});
    } catch (error: any) {
      setExpoPushToken(`${error}`);
    } finally {
      setLoadingToken(false);
    }
  }, []);

  useEffect(() => {
    const saveExpoPushToken = async (controller: AbortController) => {
      if (!expoPushToken || !person?.id) return;
      try {
        const response = await fetch(
          `${Urls.backend}/person/${person?.id}/expo-push-token`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${authData?.accessToken}`,
              "Tenant-Id": TenantConfig.tenantId,
            },
            body: JSON.stringify({ expoPushToken }),
            signal: controller.signal,
          }
        );
        if (response.ok) notificationPremissionRef.current?.close();
      } catch (error) {}
    };

    const controller = new AbortController();
    saveExpoPushToken(controller);
    return () => {
      controller.abort(); // Cleanup fetch on unmount
      if (responseListener.current) {
        Notifications.removeNotificationSubscription(responseListener.current); // Cleanup notification listener
      }
    };
  }, [expoPushToken, person?.id, authData?.accessToken]);

  return (
    <SafeAreaView
      style={[
        globlaStyle.AndroidSafeArea,
        { flex: 1, backgroundColor: Colors.white },
      ]}
    >
      <Stack.Screen
        options={{
          headerTitle: () => (
            <Text
              style={{
                fontFamily: "medium",
                fontSize: 16,
                color: Colors.black,
              }}
            >
              Notifications{" "}
              {notifications?.totalUnreadNotifications! > 0 && (
                <Text style={{ color: Colors.primary }}>
                  {notifications?.totalUnreadNotifications}
                </Text>
              )}
            </Text>
          ),
          headerStyle: { backgroundColor: Colors.white },
          headerTitleStyle: { color: Colors.black, fontFamily: "medium" },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <ArrowLeft variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity onPress={openBottomSheet}>
              <Setting2 variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
      />
      <View style={{ flex: 1, backgroundColor: Colors.white }}>
        <FilterButtons filterType={filterType} onToggleFilter={setFilterType} />
        <NotificationsList
          hasNextPage={notifications?.hasNextPage}
          loading={loading}
          filterType={filterType}
          notifications={notifications?.elements}
          newNotifications={newNotifications}
          refreshing={refreshing}
          loadingMore={loadingMore}
          onRefresh={handleRefresh}
          onLoadMore={loadMoreNotifications}
          onFetchData={() => {
            const controller = new AbortController();
            fetchNotifications(true, 0, 10, controller);
            return () => controller.abort();
          }}
        />
      </View>
      <SafeAreaView style={{ backgroundColor: Colors.white }} />
      <Portal>
        <SettingsBottomSheet
          bottomSheetRef={bottomSheetRef}
          unreadCount={newNotifications?.length || 0}
          totalElements={notifications?.elements?.length || 0}
          onReadAll={readAll}
          onDeleteAll={deleteAll}
        />
        <PushNotificationBottomSheet
          notificationPremissionRef={notificationPremissionRef}
          loadingToken={loadingToken}
          onEnableNotifications={handleRegisterForPushNotifications}
        />
      </Portal>
    </SafeAreaView>
  );
};

export default React.memo(NotificationsPage);
