import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Category, Service } from "@/app/data/models";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import TextInputComponent from "@/components/TextInput";
import { handleBack } from "@/utils";
import BottomSheet from "@gorhom/bottom-sheet";
import { FlashList } from "@shopify/flash-list";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { Add, FolderOpen, Status, TickCircle } from "iconsax-react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Keyboard,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Switch } from "react-native-gesture-handler";
import Animated, { ZoomIn } from "react-native-reanimated";

const Page = () => {
  const { edit, serviceId, tenantId, categoryId, category } =
    useLocalSearchParams();

  const { authData } = useAuth();

  const [categories, setcategories] = useState<Category[]>([]);
  const [selectedCategory, setselectedCategory] = useState<Category | null>(
    null
  );

  const paresedCategory = category ? JSON.parse(category as string) : null;

  const categoriesSheet = useRef<BottomSheet>(null);
  const [service, setService] = useState<Service>({} as Service);
  const [name, setname] = useState("");
  const [cost, setcost] = useState<number>();
  const [duration, setduration] = useState<number>();
  const [active, setactive] = useState(true);
  const [loading, setloading] = useState(false);

  const handleSelectCategory = (category: Category) => {
    Haptics.selectionAsync;
    setselectedCategory(category);
  };

  useEffect(() => {
    if (paresedCategory) {
      setselectedCategory(paresedCategory);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    const controller = new AbortController();
    try {
      const response = await fetch(
        `${Urls.backend}/categories?tenantId=${TenantConfig.tenantId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${authData?.accessToken}`,
            "Tenant-Id": TenantConfig.tenantId,
          },
          signal: controller.signal,
        }
      );
      if (response.ok) {
        const data = await response.json();
        setcategories(data.elements);
      }
    } catch (error) {}
    return () => controller.abort();
  }, [authData]);

  const fetchService = useCallback(async () => {
    const response = await fetch(
      `${Urls.backend}/service?serviceId=${serviceId}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authData?.accessToken}`,
          "Tenant-Id": TenantConfig.tenantId,
        },
      }
    );
    if (response.ok) {
      const data = await response.json();
      setService(data);
    }
  }, []);

  useEffect(() => {
    fetchService();
    fetchCategories();
  }, [serviceId]);

  useEffect(() => {
    if (service && edit) {
      setname(service?.name);
      setcost(service?.cost);
      setduration(service?.duration);
      setselectedCategory(service?.category);
      setactive(service?.active);
    }
  }, [edit, service]);

  const toggleSwitch = () => setactive((previousState) => !previousState);

  const handleAddService = async () => {
    setloading(true);
    if (!name && !selectedCategory) {
      Alert.alert("Fill in the required fields.");
      return;
    }
    try {
      const response = await fetch(`${Urls.backend}/service`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${authData?.accessToken}`,
          "Content-Type": "application/json",
          "Tenant-Id": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          name,
          cost,
          duration,
          category: selectedCategory,
          active,
          tenant: {
            id: TenantConfig.tenantId,
          },
        }),
      });

      if (response.ok) {
        // dispatch(
        //   fetchServices({
        //     categoryId: categoryId,
        //     accessToken: authData?.accessToken,
        //   })
        // );
      }
    } catch (error) {
    } finally {
      setloading(false);
      router.back();
    }
  };

  const handleEditService = async () => {
    setloading(true);
    try {
      const response = await fetch(`${Urls.backend}/service`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${authData?.accessToken}`,
          "Content-Type": "application/json",
          "Tenant-Id": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          id: service.id,
          name,
          cost,
          duration,
          category: selectedCategory,
          active,
          tenant: {
            id: TenantConfig.tenantId,
          },
        }),
      });

      if (response.ok) {
        // dispatch(
        //   fetchServices({
        //     categoryId: categoryId,
        //     accessToken: authData?.accessToken,
        //   })
        // );
      }
    } catch (error) {
    } finally {
      setloading(false);
      router.back();
    }
  };

  return (
    <View
      style={[
        {
          flex: 1,
          backgroundColor: Colors.gray,
        },
      ]}
    >
      <Stack.Screen
        options={{
          headerShadowVisible: false,
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors.white,
          },
          headerTitleStyle: {
            fontFamily: "medium",
            color: Colors.black,
          },
          title: edit ? "Service" : "New Service",
          headerLeft: () => (
            <TouchableOpacity onPress={() => handleBack()}>
              <Text style={{ fontFamily: "medium", color: Colors.black }}>
                Cancel
              </Text>
            </TouchableOpacity>
          ),
          headerRight: () => (
            <>
              {loading ? (
                <ActivityIndicator size="small" color={Colors.black} />
              ) : (
                <TouchableOpacity
                  onPress={edit ? handleEditService : handleAddService}
                >
                  <Text style={{ fontFamily: "medium", color: Colors.primary }}>
                    {edit ? "Save" : "Add"}
                  </Text>
                </TouchableOpacity>
              )}
            </>
          ),
        }}
      />

      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={{ flex: 1 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{
              flex: 1,
              paddingHorizontal: 16,
              backgroundColor: Colors.white,
            }}
          >
            <View>
              <View>
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    columnGap: 8,
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <TextInputComponent
                      autofocus={true}
                      value={name}
                      onChange={setname}
                      placeholder="Name"
                      placeholderColor={Colors.black + "9A"}
                      InputKeyboardType="default"
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <TextInputComponent
                      value={cost?.toString()}
                      onChange={setcost}
                      placeholder={`Price (${TenantConfig.currency})`}
                      placeholderColor={Colors.black + "9A"}
                      InputKeyboardType="numeric"
                    />
                  </View>
                </View>

                <TextInputComponent
                  value={duration?.toString()}
                  onChange={setduration}
                  placeholder="Duration (min)"
                  placeholderColor={Colors.black + "9A"}
                  InputKeyboardType="numeric"
                />
              </View>

              <View
                style={{
                  marginTop: 10,
                  padding: 16,
                  backgroundColor: Colors.gray,
                  borderRadius: 24,
                }}
              >
                <Pressable
                  onPress={() => categoriesSheet.current?.expand()}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: Colors.gray,
                    borderRadius: 24,
                  }}
                >
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      justifyContent: "center",
                      alignItems: "center",
                      borderRadius: 50,
                      backgroundColor: Colors.black,
                    }}
                  >
                    <FolderOpen
                      variant="Linear"
                      size={20}
                      color={Colors.primary}
                    />
                  </View>

                  <View
                    style={{
                      marginLeft: 18,
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: "medium",
                        color: Colors.black + "9A",
                        marginBottom: 3,
                        textTransform: "capitalize",
                        fontSize: 13,
                      }}
                    >
                      category
                    </Text>
                    <Text
                      style={{
                        fontFamily: "medium",
                        color: Colors.black,
                      }}
                    >
                      {selectedCategory === null
                        ? "Select category"
                        : selectedCategory?.name}
                    </Text>
                  </View>
                </Pressable>

                <View
                  style={{
                    width: "80%",
                    alignSelf: "flex-end",
                    height: 1,
                    marginVertical: 14,
                    backgroundColor: Colors.black + "0A",
                  }}
                ></View>

                <View
                  style={{
                    backgroundColor: Colors.gray,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <View
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 50,
                        justifyContent: "center",
                        alignItems: "center",
                        backgroundColor: Colors.black,
                      }}
                    >
                      <Status variant="Bulk" size={20} color={Colors.primary} />
                    </View>

                    <View
                      style={{
                        marginLeft: 18,
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: "medium",
                          color: Colors.black + "9A",
                          marginBottom: 3,
                          textTransform: "capitalize",
                          fontSize: 13,
                        }}
                      >
                        Status
                      </Text>
                      <Text
                        style={{
                          fontFamily: "medium",
                          color: Colors.black,
                        }}
                      >
                        {active ? "Active" : "Inactive"}
                      </Text>
                    </View>
                  </View>

                  <Switch
                    trackColor={{ false: Colors.black, true: Colors.primary }}
                    onValueChange={toggleSwitch}
                    value={active}
                  />
                </View>
              </View>
            </View>
          </ScrollView>

          <SafeAreaView style={{ backgroundColor: Colors.white }} />
        </View>
      </TouchableWithoutFeedback>

      <ReusableBottomSheet
        ref={categoriesSheet}
        snapPoints={["50%"]}
        backdropPressBehavior="close"
      >
        <View
          style={{
            marginBottom: 10,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text
            style={{
              fontFamily: "medium",
              color: Colors.black,
              fontSize: 17,
            }}
          >
            Select category
          </Text>
          <Pressable
            onPress={() => categoriesSheet.current?.close()}
            style={{
              width: 28,
              height: 28,
              backgroundColor: Colors.gray,
              borderRadius: 50,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <View style={{ transform: "rotate(-45deg)" }}>
              <Add variant="Linear" size={16} color={Colors.black} />
            </View>
          </Pressable>
        </View>

        <FlashList
          estimatedItemSize={100}
          data={categories}
          keyExtractor={({ id }) => id.toString()}
          ItemSeparatorComponent={() => (
            <View
              style={{
                width: "100%",
                height: 1,
                backgroundColor: Colors.gray,
              }}
            ></View>
          )}
          renderItem={({ item }: { item: Category }) => (
            <Pressable
              onPress={() => {
                handleSelectCategory(item);
                categoriesSheet.current?.close();
              }}
              style={{
                paddingVertical: 22,
                justifyContent: "space-between",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <View>
                <View
                  style={{
                    marginTop: 4,
                    flexDirection: "row",
                    alignItems: "center",
                    columnGap: 10,
                  }}
                >
                  <FolderOpen variant="Bulk" size={20} color={Colors.black} />
                  <Text
                    style={{
                      color: Colors.black,
                      fontFamily: "medium",
                      fontSize: 16,
                      textTransform: "capitalize",
                    }}
                  >
                    {item?.name}
                  </Text>
                </View>
              </View>

              <View style={{ flexDirection: "row", alignItems: "center" }}>
                {selectedCategory?.id === item.id ? (
                  <Animated.View
                    style={{ marginRight: 4 }}
                    entering={ZoomIn.springify().duration(200)}
                  >
                    <TickCircle
                      size={18}
                      variant="Bold"
                      color={Colors.primary}
                    />
                  </Animated.View>
                ) : (
                  <View
                    style={{
                      borderWidth: 1,
                      width: 18,
                      height: 18,
                      borderRadius: 50,
                      borderColor: Colors.black + "9A",
                      borderStyle: "dashed",
                    }}
                  ></View>
                )}
              </View>
            </Pressable>
          )}
        />
      </ReusableBottomSheet>
    </View>
  );
};

export default React.memo(Page);
