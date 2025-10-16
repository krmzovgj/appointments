import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import { useEmployees } from "@/app/hooks/useEmployees";
import { useStores } from "@/app/hooks/useStores";
import { ProfilePicture } from "@/components/ProfilePicture";
import { ProgressBar } from "@/components/UI/ProgressBar";
import globlaStyle from "@/globlaStyle";
import { capitalizeTitle } from "@/utils";
import { useIsFocused } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { router, Stack, useFocusEffect } from "expo-router";
import { EmojiNormal, TickCircle } from "iconsax-react-native";
import React, { useCallback, useEffect, useMemo, useState } from "react"; // Added useMemo
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  Pressable,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
  ZoomIn,
} from "react-native-reanimated";

const Page = () => {
  const { authData } = useAuth();
  const {
    stores,
    error,
    fetchStores,
    loadingStores: storesLoading,
  } = useStores(authData?.accessToken!);
  const [selectedEmployee, setSelectedEmployee] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { employees, fetchEmployees } = useEmployees();

  useFocusEffect(
    useCallback(() => {
      fetchStores();
      return () => {
        setSelectedEmployee(null);
      };
    }, [fetchStores])
  );

  useEffect(() => {
    if (authData?.accessToken) {
      fetchStores();
    }
  }, [authData?.accessToken, fetchStores]);

  useEffect(() => {
    if (stores.length > 0 && authData?.accessToken && !loading) {
      setLoading(true);
      fetchEmployees(authData.accessToken, stores[0]?.id).finally(() =>
        setLoading(false)
      );
    }
  }, [stores, authData?.accessToken, fetchEmployees]);

  const handleSelectBarber = (personId: string) => {
    Haptics.impactAsync();
    setSelectedEmployee((prev) => (prev === personId ? null : personId));
  };

  const handleNext = useCallback(() => {
    if (selectedEmployee === null) {
      Alert.alert(`Select ${stores[0]?.type.employeeSingular} first.`);
    } else {
      router.push({
        pathname: "/(authenticated)/(schedule)/select-service",
        params: {
          tenantId: TenantConfig.tenantId,
          selectedEmployee,
          employeeSingular: stores[0]?.type.employeeSingular,
          employeesPlural: stores[0]?.type.employeesPlural,
          storeName: stores[0]?.name,
          storeId: stores[0]?.id,
        },
      });
    }
  }, [selectedEmployee, stores]);

  useEffect(() => {
    if (selectedEmployee !== null) {
      setTimeout(() => handleNext(), 100);
    }
  }, [selectedEmployee]);

  const progress = useSharedValue(0);
  const isFocused = useIsFocused();

  useEffect(() => {
    let isMounted = true;
    if (isFocused && isMounted) {
      progress.value = withDelay(
        150,
        withTiming(0.2, { duration: 800, easing: Easing.out(Easing.cubic) })
      );
    }
    return () => {
      isMounted = false;
      progress.value = 0;
    };
  }, [isFocused]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const headerLeft = useMemo(
    () => (
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={{ fontFamily: "medium", color: Colors.cancel }}>
          Cancel
        </Text>
      </TouchableOpacity>
    ),
    []
  );

  return (
    <SafeAreaView style={[globlaStyle.AndroidSafeArea, { flex: 1 }]}>
      <Stack.Screen
        options={{
          title: capitalizeTitle(stores[0]?.type.employeeSingular, "Employees"),
          headerShown: true,
          headerLeft: () => headerLeft,
        }}
      />
      <Animated.View
        entering={FadeIn.delay(50)}
        style={{
          flexGrow: 1,
          paddingBottom: Platform.OS === "android" ? 20 : 0,
          flex: 1,
          position: "relative",
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: Colors.white,
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <ProgressBar animatedStyle={animatedStyle} />
          <View style={{ flex: 1 }}>
            <View style={{ marginTop: 50 }}>
              <Text style={globlaStyle.scheduleScreenTitle}>
                Choose <Text style={{textTransform: 'capitalize'}}>{stores[0]?.type.employeeSingular || "Employee"}</Text>
              </Text>
              <Text style={globlaStyle.scheduleScreenSubTitle}>
                Choose the desired{" "}
                {stores[0]?.type.employeeSingular || "employee"} {"\n"}for your
                appointment
              </Text>
            </View>
            <View style={{ flex: 1, paddingHorizontal: 16 }}>
              {storesLoading || loading ? (
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <ActivityIndicator size="small" color={Colors.black} />
                </View>
              ) : (
                <View style={{ flex: 1 }}>
                  {employees?.length > 0 ? (
                    <FlatList
                      data={employees}
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{
                        paddingBottom: 10,
                        paddingTop: 32,
                      }}
                      ItemSeparatorComponent={() => (
                        <View style={{ height: 6 }} />
                      )}
                      keyExtractor={(item) => item.id.toString()}
                      renderItem={({ item }) => (
                        <Pressable
                          onPress={() => handleSelectBarber(item.id)}
                          style={{
                            flex: 1,
                            padding: 18,
                            backgroundColor: Colors.gray,
                            borderRadius: 28,
                          }}
                        >
                          <View
                            style={{
                              display: "flex",
                              flexDirection: "row",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            {!item.imageUrl && (
                              <ProfilePicture
                                borderColor={Colors.black + "0A"}
                                customWidth={46}
                                customHeight={46}
                                employeeColor={item.profileColor}
                                firstName={item.firstName}
                                customFontSize={18}
                                imageUrl={item.imageUrl}
                              />
                            )}
                            {item.imageUrl && (
                              <Image
                                style={{
                                  backgroundColor: Colors.white,
                                  borderRadius: 50,
                                  width: 50,
                                  height: 50,
                                }}
                                source={{ uri: item.imageUrl }}
                              />
                            )}
                            <View
                              style={{
                                display: "flex",
                                paddingHorizontal: 16,
                                flexDirection: "row",
                                flex: 1,
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <View>
                                <Text
                                  style={{
                                    textTransform: "uppercase",
                                    fontFamily: "medium",
                                    color: Colors.black + "9A",
                                    fontSize: 12,
                                  }}
                                >
                                  {stores[0]?.type.employeeSingular ||
                                    "Employee"}
                                </Text>
                                <Text
                                  style={{
                                    fontFamily: "medium",
                                    marginTop: 1,
                                    color: Colors.black,
                                    fontSize: 16,
                                  }}
                                >
                                  {item.firstName} {item.lastName}
                                </Text>
                              </View>
                              {item.id === selectedEmployee ? (
                                <Animated.View
                                  key="selected"
                                  entering={ZoomIn.springify().duration(200)}
                                >
                                  <TickCircle
                                    size={28}
                                    variant="Bold"
                                    color={Colors.black}
                                  />
                                </Animated.View>
                              ) : (
                                <Animated.View
                                  key={"unselected"}
                                  entering={FadeIn}
                                  style={{
                                    width: 28,
                                    height: 28,
                                    borderRadius: 50,
                                    borderWidth: 1,
                                    borderStyle: "dashed",
                                    borderColor: Colors.black + "4A",
                                  }}
                                />
                              )}
                            </View>
                          </View>
                        </Pressable>
                      )}
                    />
                  ) : (
                    <View
                      style={{
                        height: "100%",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      {stores.length === 0 ? (
                        <Text
                          style={{
                            fontFamily: "medium",
                            marginTop: 10,
                            color: Colors.black,
                            textAlign: "center",
                          }}
                        >
                          No stores available
                        </Text>
                      ) : (
                        <>
                          <EmojiNormal
                            variant="Bulk"
                            size={72}
                            color={Colors.black}
                          />
                          <Text
                            style={{
                              fontFamily: "medium",
                              marginTop: 10,
                              color: Colors.black,
                              textAlign: "center",
                            }}
                          >
                            There are no available {"\n"}
                            {stores[0]?.type.employeesPlural || "employees"} at
                            the moment
                          </Text>
                        </>
                      )}
                    </View>
                  )}
                </View>
              )}
            </View>
          </View>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

export default React.memo(Page);
