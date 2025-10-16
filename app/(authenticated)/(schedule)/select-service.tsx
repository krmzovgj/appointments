import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Employee, Service } from "@/app/data/models";
import { ProgressBar } from "@/components/UI/ProgressBar";
import SectionHeader from "@/components/UI/SectionHeader";
import globlaStyle from "@/globlaStyle";
import { formatDuration } from "@/utils";
import { useIsFocused } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import {
  ArrowLeft,
  EmojiNormal,
  Folder,
  Folder2,
  RecordCircle,
  TickCircle,
} from "iconsax-react-native";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SafeAreaView,
  SectionList,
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

interface ServiceState {
  totalElements: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
  hasNextPage: boolean;
  elements: Service[];
}

const Page = () => {
  const {
    selectedEmployee,
    employeeSingular,
    storeName,
    logoUrl,
    storeId,
    employeePlural,
  } = useLocalSearchParams();
  const { authData } = useAuth();
  const [selectedServices, setSelectedServices] = useState<{
    [category: string]: {
      id: number;
      name: string;
      price: number;
      duration: number;
    };
  }>({});
  const [employee, setEmployee] = useState<Employee>({} as Employee);
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState<ServiceState>();

  const fetchEmployeeById = useCallback(async () => {
    try {
      const response = await fetch(
        `${Urls.backend}/employee?employeeId=${selectedEmployee}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authData?.accessToken}`,
            "TENANT-ID": TenantConfig.tenantId,
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setEmployee(data);
      }
    } catch (error) {}
  }, [selectedEmployee, authData?.accessToken]);

  const fetchServices = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${Urls.backend}/services?employeeId=${selectedEmployee}&storeId=${storeId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authData?.accessToken}`,
            "TENANT-ID": TenantConfig.tenantId,
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setServices(data);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }, [selectedEmployee, storeId, authData?.accessToken]);

  const groupedServices = useMemo(
    () =>
      services?.elements?.reduce(
        (acc, service) => {
          const categoryName = service.category.name;
          if (!acc[categoryName]) {
            acc[categoryName] = [];
          }
          acc[categoryName].push(service);
          return acc;
        },
        {} as { [key: string]: Service[] }
      ) ?? {},
    [services]
  );

  const sections = useMemo(
    () =>
      Object.keys(groupedServices).map((category) => ({
        title: category,
        data: groupedServices[category],
      })),
    [groupedServices]
  );

  useEffect(() => {
    fetchServices();
    fetchEmployeeById();
  }, [fetchServices, fetchEmployeeById]);

  const handleServicePress = useCallback(
    ({
      category,
      id,
      name,
      price,
      duration,
    }: {
      category: string;
      id: number;
      name: string;
      price: number;
      duration: number;
    }) => {
      Haptics.impactAsync();
      setSelectedServices((prevSelected) => {
        const newSelected = { ...prevSelected };
        if (newSelected[category]?.id === id) {
          delete newSelected[category];
        } else {
          newSelected[category] = { id, name, price, duration };
        }
        return newSelected;
      });
    },
    []
  );

  const handleNext = useCallback(() => {
    const selectedServiceIds = Object.values(selectedServices).map(
      (service) => service.id
    );
    const selectedServicesArray = Object.values(selectedServices);
    if (selectedServicesArray.length > 0) {
      const serializedServices = JSON.stringify(selectedServices);
      router.push({
        pathname: "/(authenticated)/(schedule)/select-date",
        params: {
          selectedServices: serializedServices,
          selectedEmployee,
          employeeSingular,
          employeeName: employee?.firstName,
          selectedServiceIds: selectedServiceIds.join(","),
          storeName,
          employeePlural,
          logoUrl,
        },
      });
    } else {
      Alert.alert("Choose at least one service");
    }
  }, [
    selectedServices,
    selectedEmployee,
    employeeSingular,
    employee?.firstName,
    storeName,
    employeePlural,
    logoUrl,
  ]);

  const progress = useSharedValue(0.2);
  const isFocused = useIsFocused();

  useEffect(() => {
    let isMounted = true;
    if (isFocused && isMounted) {
      progress.value = withDelay(
        150,
        withTiming(0.4, { duration: 800, easing: Easing.out(Easing.cubic) })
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
        <ArrowLeft variant="Linear" size={24} color={Colors.black} />
      </TouchableOpacity>
    ),
    []
  );

  return (
    <SafeAreaView style={[globlaStyle.AndroidSafeArea, { flex: 1 }]}>
      <Stack.Screen
        options={{
          title: "Service",
          headerShown: true,
          headerLeft: () => headerLeft,
          headerRight: () => (
            <TouchableOpacity onPress={handleNext}>
              <Text style={{ fontFamily: "medium", color: Colors.primary }}>
                Proceed
              </Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Animated.View
        entering={FadeIn.delay(50)}
        style={{ flex: 1, backgroundColor: Colors.white }}
      >
        <View
          style={{
            flex: 1,
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <ProgressBar animatedStyle={animatedStyle} />
          <View style={{ flex: 1, backgroundColor: Colors.white }}>
            <View style={{ marginTop: 50 }}>
              <Text style={globlaStyle.scheduleScreenTitle}>
              Choose Service
              </Text>
              <Text style={globlaStyle.scheduleScreenSubTitle}>
                Choose the desired service {"\n"}for your appointment
              </Text>
            </View>
            <View style={{ flex: 1, backgroundColor: Colors.white }}>
              {loading ? (
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: Colors.white,
                  }}
                >
                  <ActivityIndicator size="small" color={Colors.black} />
                </View>
              ) : sections.length > 0 ? (
                <SectionList
                  initialNumToRender={10}
                  maxToRenderPerBatch={10}
                  windowSize={5}
                  showsVerticalScrollIndicator={false}
                  style={{ paddingHorizontal: 16, marginTop: 32 }}
                  sections={sections}
                  ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
                  stickySectionHeadersEnabled={true}
                  SectionSeparatorComponent={() => (
                    <View style={{ height: 16 }} />
                  )}
                  keyExtractor={(item) => item.id.toString()}
                  renderItem={({ item, section: { title } }) => (
                    <Pressable
                      onPress={() =>
                        handleServicePress({
                          category: title,
                          id: item.id,
                          name: item.name,
                          price: item.cost,
                          duration: item.duration,
                        })
                      }
                      style={{
                        backgroundColor: Colors.gray,
                        borderRadius: 28,
                        position: "relative",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <View style={{ flex: 1 }}>
                        <View
                          style={{
                            width: "100%",
                            display: "flex",
                            flexDirection: "row",
                            padding: 22,
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <View>
                            <Text
                              style={{
                                fontFamily: "medium",
                                color: Colors.black,
                                fontSize: 16,
                              }}
                            >
                              {item.name}
                            </Text>
                            <View
                              style={{
                                marginTop: 3,
                                flexDirection: "row-reverse",
                                alignItems: "center",
                                columnGap: 8,
                              }}
                            >
                              <Text
                                style={{
                                  fontFamily: "medium",
                                  fontSize: 12,
                                  color: Colors.black,
                                }}
                              >
                                {formatDuration(item.duration)}
                              </Text>
                              <RecordCircle
                                variant="Bulk"
                                size={8}
                                color={Colors.black}
                              />
                              <View
                                style={{
                                  alignItems: "center",
                                  flexDirection: "row-reverse",
                                }}
                              >
                                <Text
                                  style={{
                                    fontFamily: "medium",
                                    fontSize: 12,
                                    color: Colors.black,
                                  }}
                                >
                                  <Text style={{ color: Colors.black + "9A" }}>
                                    $
                                  </Text>
                                  {item.cost}
                                </Text>
                              </View>
                            </View>
                          </View>
                          {selectedServices[title]?.id === item.id ? (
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
                            <Animated.View entering={FadeIn}>
                              <TickCircle
                                size={28}
                                variant="Linear"
                                color={Colors.black + "4A"}
                              />
                            </Animated.View>
                          )}
                        </View>
                      </View>
                    </Pressable>
                  )}
                  renderSectionHeader={({ section }) => {
                    const sectionIndex = sections.findIndex(
                      (s) => s.title === section.title
                    );
                    return (
                      <View
                        style={{
                          paddingTop: sectionIndex !== 0 ? 20 : 0,
                          backgroundColor: Colors.white,
                        }}
                      >
                        <SectionHeader
                          icon={
                            <Folder2
                              variant="Bold"
                              size={16}
                              color={Colors.black}
                            />
                          }
                          label={section.title}
                        />
                      </View>
                    );
                  }}
                />
              ) : (
                <View
                  style={{
                    height: "100%",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <EmojiNormal variant="Bulk" size={72} color={Colors.black} />
                  <Text
                    style={{
                      fontFamily: "medium",
                      marginTop: 10,
                      color: Colors.black,
                      textAlign: "center",
                    }}
                  >
                    {employee?.firstName} currently has {"\n"}no available
                    services.
                  </Text>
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
