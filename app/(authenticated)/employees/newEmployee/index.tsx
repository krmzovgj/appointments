import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import {
  Employee,
  PersonRole,
  Service,
  Store,
  Tenant,
} from "@/app/data/models";
import { useStores } from "@/app/hooks/useStores";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import TextInputComponent from "@/components/TextInput";
import BottomSheet from "@gorhom/bottom-sheet";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import {
  Add,
  Archive,
  Building,
  TickCircle,
  UserOctagon,
} from "iconsax-react-native";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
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
  const { tenantId, employeeId } = useLocalSearchParams();
  const editMode = !!employeeId;
  const { authData, currentEmployee } = useAuth();
  const { stores, fetchStores } = useStores(authData?.accessToken!);

  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(false);
  const [services, setservices] = useState<Service[]>([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobilePhone, setMobilePhone] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [password, setPassword] = useState("");
  const [store, setStore] = useState<Store | null>(null);
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [tenant, setTenant] = useState<Tenant>({} as Tenant);
  const [isManager, setisManager] = useState(false);

  const storesBottomSheet = useRef<BottomSheet>(null);
  const servicesBottomSheet = useRef<BottomSheet>(null);

  const fetchEmployee = useCallback(async () => {
    if (!editMode) return;
    try {
      const response = await fetch(
        `${Urls.backend}/employee?employeeId=${employeeId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${authData?.accessToken}`,
            "Content-Type": "application/json",
            "TENANT-ID": TenantConfig.tenantId,
          },
        }
      );
      if (response.status === 200) {
        const data = await response.json();
        data.services = data.services.map((serviceId: number) =>
          services.find((s) => s.id === serviceId)
        );
        setEmployee(data);
      }
    } catch (error) {}
  }, [editMode, employeeId, authData?.accessToken, services]);

  const fetchServices = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${Urls.backend}/services?tenantId=${TenantConfig.tenantId}`,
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
        setservices(data.elements);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }, [authData?.accessToken]);

  useEffect(() => {
    fetchStores();
    fetchServices();
    if (editMode) fetchEmployee();
  }, []);

  useEffect(() => {
    if (editMode && employee) {
      setFirstName(employee.firstName);
      setLastName(employee.lastName);
      setEmail(employee.email);
      setMobilePhone(employee.mobilePhone);
      setBio(employee.bio || "");
      setisManager(employee.role === PersonRole.MANAGER);
      setSelectedServices(employee.services?.map((s) => s?.id) || []);
      setStore(employee.store);
      setTenant(employee.store.tenant);
    }
  }, [editMode, employee]);

  const handleSelectStore = useCallback((item: Store) => {
    setStore(item);
    Haptics.selectionAsync();
    storesBottomSheet.current?.close();
  }, []);

  const handleServiceSelect = useCallback((serviceId: number) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  }, []);

  const toggleSwitch = useCallback(() => setisManager((prev) => !prev), []);

  const handleAddEmployee = useCallback(async () => {
    const trimmedFirstName = firstName.trim();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedFirstName || !trimmedEmail || !trimmedPassword || !store) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${Urls.backend}/employee`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${authData?.accessToken}`,
          "Content-Type": "application/json",
          "TENANT-ID": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          firstName,
          lastName,
          mobilePhone,
          email,
          bio,
          store: { id: store.id },
          services: selectedServices,
          role: isManager ? PersonRole.MANAGER : PersonRole.EMPLOYEE,
          active: true,
          password,
        }),
      });
      if (response.ok) router.back();
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }, [
    firstName,
    lastName,
    mobilePhone,
    email,
    bio,
    store,
    selectedServices,
    isManager,
    password,
    authData?.accessToken,
  ]);

  const handleEditEmployee = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${Urls.backend}/employee`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${authData?.accessToken}`,
          "Content-Type": "application/json",
          "TENANT-ID": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          id: employeeId,
          firstName,
          lastName,
          mobilePhone,
          email,
          bio,
          services: selectedServices,
          role: isManager ? PersonRole.MANAGER : PersonRole.EMPLOYEE,
          active: true,
          store: { id: employee?.store.id },
        }),
      });
      if (response.ok) router.back();
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }, [
    employeeId,
    firstName,
    lastName,
    mobilePhone,
    email,
    bio,
    selectedServices,
    isManager,
    employee,
    authData?.accessToken,
  ]);

  const headerLeft = useMemo(
    () => (
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={{ fontFamily: "medium", color: Colors.black }}>
          Cancel
        </Text>
      </TouchableOpacity>
    ),
    []
  );


  const headerRight = useMemo(
    () =>
      loading ? (
        <ActivityIndicator size="small" color={Colors.black} />
      ) : (
        <TouchableOpacity
          onPress={editMode ? handleEditEmployee : handleAddEmployee}
        >
          <Text style={{ fontFamily: "medium", color: Colors.primary }}>
            {editMode ? "Save" : "Add"}
          </Text>
        </TouchableOpacity>
      ),
    [loading, editMode, handleEditEmployee, handleAddEmployee]
  );

  return (
    <View style={{ flex: 1, backgroundColor: Colors.gray }}>
      <SafeAreaView style={{ backgroundColor: Colors.gray }} />
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={{ flex: 1 }}>
          <Stack.Screen
            options={{
              headerStyle: { backgroundColor: Colors.white },
              headerShadowVisible: false,
              headerShown: true,
              headerTitleStyle: { fontFamily: "medium", color: Colors.black },
              title: editMode ? "Employee" : "New Employee",
              headerLeft: () => headerLeft,
              headerRight: () => headerRight,
            }}
          />
          <View
            style={{
              flex: 1,
              paddingHorizontal: 16,
              backgroundColor: Colors.white,
            }}
          >
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={{ flex: 1, backgroundColor: Colors.white }}
            >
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
                      InputKeyboardType="default"
                      placeholder="First Name"
                      placeholderColor={Colors.black + "9A"}
                      value={firstName}
                      onChange={setFirstName}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <TextInputComponent
                      InputKeyboardType="default"
                      placeholder="Last name"
                      placeholderColor={Colors.black + "9A"}
                      value={lastName}
                      onChange={setLastName}
                    />
                  </View>
                </View>
                <TextInputComponent
                  InputKeyboardType="default"
                  placeholder="Phone number"
                  placeholderColor={Colors.black + "9A"}
                  value={mobilePhone}
                  onChange={setMobilePhone}
                />
                <TextInputComponent
                  InputKeyboardType="email-address"
                  placeholder="Email"
                  placeholderColor={Colors.black + "9A"}
                  value={email}
                  onChange={setEmail}
                />
                {editMode && (
                  <TextInputComponent
                    multiline={true}
                    InputKeyboardType="default"
                    placeholder="Bio"
                    placeholderColor={Colors.black + "9A"}
                    value={bio}
                    onChange={setBio}
                  />
                )}
                {!editMode && (
                  <TextInputComponent
                    InputKeyboardType="visible-password"
                    placeholder="Password"
                    placeholderColor={Colors.black + "9A"}
                    value={password}
                    onChange={setPassword}
                  />
                )}
                <View style={{ marginVertical: 12 }}>
                  <View
                    style={{
                      padding: 16,
                      backgroundColor: Colors.gray,
                      borderRadius: 24,
                    }}
                  >
                    <Pressable
                      onPress={() => storesBottomSheet.current?.expand()}
                      style={{ flexDirection: "row", alignItems: "center" }}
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
                        <Building
                          variant="Linear"
                          size={20}
                          color={Colors.primary}
                        />
                      </View>
                      <View style={{ marginLeft: 18 }}>
                        <Text
                          style={{
                            fontFamily: "medium",
                            color: Colors.black + "9A",
                            marginBottom: 3,
                            textTransform: "capitalize",
                            fontSize: 13,
                          }}
                        >
                          store
                        </Text>
                        <Text
                          style={{ fontFamily: "medium", color: Colors.black }}
                        >
                          {store ? store.name : "Select store"}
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
                    />
                    <Pressable
                      onPress={() => {
                        Keyboard.dismiss();
                        servicesBottomSheet.current?.expand();
                      }}
                      style={{ flexDirection: "row", alignItems: "center" }}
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
                        {selectedServices.length === 0 ? (
                          <Archive
                            variant="Linear"
                            size={18}
                            color={Colors.primary}
                          />
                        ) : (
                          <Text
                            style={{
                              fontFamily: "semiBold",
                              color: Colors.primary,
                            }}
                          >
                            {selectedServices.length}
                          </Text>
                        )}
                      </View>
                      <View style={{ marginLeft: 18 }}>
                        <Text
                          style={{
                            fontFamily: "medium",
                            color: Colors.black + "9A",
                            marginBottom: 3,
                            textTransform: "capitalize",
                            fontSize: 13,
                          }}
                        >
                          Services
                        </Text>
                        <Text
                          style={{ fontFamily: "medium", color: Colors.black }}
                        >
                          {selectedServices.length === 0
                            ? "Select services"
                            : "See / Services"}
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
                    />
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <View
                        style={{ flexDirection: "row", alignItems: "center" }}
                      >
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
                          <UserOctagon
                            variant="Linear"
                            size={20}
                            color={Colors.primary}
                          />
                        </View>
                        <View style={{ marginLeft: 18 }}>
                          <Text
                            style={{
                              fontFamily: "medium",
                              color: Colors.black + "9A",
                              marginBottom: 3,
                              textTransform: "capitalize",
                              fontSize: 13,
                            }}
                          >
                            add as
                          </Text>
                          <Text
                            style={{
                              fontFamily: "medium",
                              color: Colors.black,
                            }}
                          >
                            Manager
                          </Text>
                        </View>
                      </View>
                      <Switch
                        trackColor={{
                          false: Colors.black,
                          true: Colors.primary,
                        }}
                        onValueChange={toggleSwitch}
                        value={isManager}
                      />
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>
            <SafeAreaView style={{ backgroundColor: Colors.white }} />
          </View>
        </View>
      </TouchableWithoutFeedback>
      <ReusableBottomSheet
        ref={storesBottomSheet}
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
            style={{ fontFamily: "medium", color: Colors.black, fontSize: 17 }}
          >
            Select store
          </Text>
          <Pressable
            onPress={() => storesBottomSheet.current?.close()}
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
        <FlatList
          showsVerticalScrollIndicator={false}
          data={stores}
          keyExtractor={({ id }) => id.toString()}
          ItemSeparatorComponent={() => (
            <View
              style={{ width: "100%", height: 1, backgroundColor: Colors.gray }}
            />
          )}
          renderItem={({ item }: { item: Store }) => (
            <Pressable
              onPress={() => handleSelectStore(item)}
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
                  <Building variant="Bulk" size={20} color={Colors.black} />
                  <Text
                    style={{
                      color: Colors.black,
                      fontFamily: "medium",
                      fontSize: 16,
                    }}
                  >
                    {item?.name}
                  </Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                {store?.id === item.id ? (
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
                  />
                )}
              </View>
            </Pressable>
          )}
        />
      </ReusableBottomSheet>
      <ReusableBottomSheet
        ref={servicesBottomSheet}
        snapPoints={["45%"]}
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
            style={{ fontFamily: "medium", fontSize: 17, color: Colors.black }}
          >
            Select Services
          </Text>
          <Pressable
            onPress={() => servicesBottomSheet.current?.close()}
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
        <FlatList
          showsVerticalScrollIndicator={false}
          data={services}
          keyExtractor={(item) => item.id.toString()}
          ItemSeparatorComponent={() => (
            <View
              style={{ width: "100%", height: 1, backgroundColor: Colors.gray }}
            />
          )}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => handleServiceSelect(item.id)}
              style={{
                paddingVertical: 22,
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexDirection: "row",
              }}
            >
              <View>
                <Text style={{ color: Colors.black, fontFamily: "medium" }}>
                  {item?.name}
                </Text>
                <View
                  style={{
                    marginTop: 4,
                    flexDirection: "row",
                    alignItems: "center",
                    columnGap: 6,
                  }}
                >
                  <Archive variant="Bold" size={15} color={Colors.black} />
                  <Text
                    style={{
                      fontFamily: "medium",
                      textTransform: "capitalize",
                      color: Colors.black + "8A",
                    }}
                  >
                    {item?.category.name}
                  </Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                {selectedServices?.includes(item?.id) ? (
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
                  />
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
