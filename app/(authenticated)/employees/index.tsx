import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Employee, Person } from "@/app/data/models";
import { useEmployees } from "@/app/hooks/useEmployees";
import { useStores } from "@/app/hooks/useStores";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import ProfileSheet, {
  ProfileSheetRef,
} from "@/components/BottomSheet/ProfileSheet";
import EmployeeCard from "@/components/Cards/EmployeeCard";
import globlaStyle from "@/globlaStyle";
import { capitalizeTitle, handleBack } from "@/utils";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import { FlashList } from "@shopify/flash-list";
import * as Haptics from "expo-haptics";
import { router, Stack, useFocusEffect } from "expo-router";
import {
  AddCircle,
  ArrowLeft,
  ArrowRight,
  Edit,
  Trash,
} from "iconsax-react-native";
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
  Pressable,
  SafeAreaView,
  Text,
  View
} from "react-native";

const Page = () => {
  const profileSheetRef = useRef<ProfileSheetRef>(null);
  const [selectedEmployee, setselectedEmployee] = useState({} as Employee);
  const { authData, person, currentEmployee } = useAuth();
  const { stores, error, fetchStores, loadingStores } = useStores(
    authData?.accessToken!
  );
  const [loading, setLoading] = useState(false);
  const { employees, fetchEmployees } = useEmployees();
  const settingsSheet = useRef<BottomSheet>(null);

  useEffect(() => {
    if (authData?.accessToken) {
      fetchStores();
    }
  }, [fetchStores, authData?.accessToken]);

  useFocusEffect(
    useCallback(() => {
      if (stores.length > 0 && authData?.accessToken && !loading) {
        setLoading(true);
        fetchEmployees(authData.accessToken, stores[0]?.id).finally(() =>
          setLoading(false)
        );
      }
    }, [stores, authData?.accessToken, fetchEmployees])
  );

  const openProfileSheet = useCallback(
    (customerId?: string | undefined, employeeId?: string | undefined) => {
      profileSheetRef.current?.openProfileSheet(customerId, employeeId);
    },
    []
  );

  const selectEmployee = useCallback((employee: Employee) => {
    Haptics.selectionAsync();
    setselectedEmployee(employee);
    settingsSheet.current?.expand();
  }, []);

  const handleDeleteEmployee = useCallback(
    async (item: Person) => {
      if (item?.id === person?.id) {
        Alert.alert("You cannot delete your own profile.");
        return;
      }
      Alert.alert(
        "Delete employee",
        `Are you sure you want to delete ${item.firstName}?`,
        [
          { text: "No" },
          {
            text: "Delete",
            style: "destructive",
            onPress: async () => {
              try {
                const response = await fetch(
                  `${Urls.backend}/person?personId=${item.id}`,
                  {
                    method: "DELETE",
                    headers: {
                      Authorization: `Bearer ${authData?.accessToken}`,
                      "Tenant-Id": TenantConfig.tenantId,
                    },
                  }
                );
                if (response.ok) {
                  fetchEmployees(authData?.accessToken, stores[0]?.id);
                }
              } catch (error) {}
            },
          },
        ]
      );
    },
    [person, authData?.accessToken, fetchEmployees, stores]
  );

  const editEmployee = useCallback(() => {
    settingsSheet.current?.close();
    setTimeout(() => {
      router.push({
        pathname: "/employees/newEmployee",
        params: { employeeId: selectedEmployee.id },
      });
    }, 100);
  }, [selectedEmployee]);

  const newEmployee = useCallback(() => {
    router.push({
      pathname: "/employees/newEmployee",
      params: { tenantId: currentEmployee?.store.tenant.id },
    });
  }, [currentEmployee?.store.tenant.id]);

  const headerLeft = useMemo(
    () => (
      <Pressable onPress={handleBack}>
        <ArrowLeft variant="Linear" size={24} color={Colors.black} />
      </Pressable>
    ),
    []
  );

  const headerRight = useMemo(
    () => (
      <Pressable onPress={newEmployee}>
        <AddCircle variant="Bold" size={27} color={Colors.black} />
      </Pressable>
    ),
    [newEmployee]
  );

  return (
    <View style={{ flex: 1, backgroundColor: Colors.gray }}>
      <Stack.Screen
        options={{
          title: capitalizeTitle(stores[0]?.type.employeesPlural, "Employees"),
          headerStyle: { backgroundColor: Colors.white },
          headerTitleStyle: { color: Colors.black, fontFamily: "medium" },
          headerLeft: () => headerLeft,
          headerRight: () => headerRight,
        }}
      />
      <View style={{ flex: 1, padding: 16, backgroundColor: Colors.white }}>
        <View style={{ flex: 1 }}>
          <FlashList
            data={employees}
            estimatedItemSize={82}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={{ height: 6 }} />}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <EmployeeCard
                openProfile={() => openProfileSheet(undefined, item.id)}
                onLongPress={() => selectEmployee(item)}
                item={item}
              />
            )}
          />
        </View>
      </View>
      <Portal>
        <ProfileSheet ref={profileSheetRef} />
        <ReusableBottomSheet
          detached={true}
          customPadding={0}
          backdropPressBehavior="close"
          snapPoints={[Platform.OS === "android" ? "25%" : "31%"]}
          ref={settingsSheet}
        >
          <View style={{ flex: 1 }}>
            <View style={globlaStyle.bottomSheetTitle}>
              <Text style={{ fontFamily: "medium", color: Colors.black }}>
                {selectedEmployee.firstName} {selectedEmployee.lastName}
              </Text>
            </View>
            <Pressable onPress={editEmployee} style={{ flex: 1 }}>
              <View
                style={[
                  globlaStyle.bottomSheetActionContainer,
                  {
                    borderBottomColor: Colors.black + "0A",
                    borderBottomWidth: 1,
                  },
                ]}
              >
                <View style={globlaStyle.bottomSheetIcon}>
                  <Edit size={20} variant="Bulk" color={Colors.black} />
                </View>
                <View style={globlaStyle.bottomSheetItemText}>
                  <Text
                    style={{
                      fontFamily: "medium",
                      marginLeft: 14,
                      color: Colors.black,
                    }}
                  >
                    Edit
                  </Text>
                  <ArrowRight
                    variant="TwoTone"
                    color={Colors.black}
                    size={16}
                  />
                </View>
              </View>
            </Pressable>
            <Pressable
              onPress={() => {
                handleDeleteEmployee(selectedEmployee);
                settingsSheet.current?.close();
              }}
              style={{ flex: 1 }}
            >
              <View style={[globlaStyle.bottomSheetActionContainer]}>
                <View style={globlaStyle.bottomSheetIcon}>
                  <Trash size={20} variant="Bulk" color={"red"} />
                </View>
                <View style={globlaStyle.bottomSheetItemText}>
                  <Text
                    style={{
                      fontFamily: "medium",
                      marginLeft: 14,
                      color: Colors.black,
                    }}
                  >
                    Delete
                  </Text>
                  <ArrowRight
                    variant="TwoTone"
                    color={Colors.black}
                    size={16}
                  />
                </View>
              </View>
            </Pressable>
          </View>
        </ReusableBottomSheet>
      </Portal>
      <SafeAreaView style={{ backgroundColor: Colors.white }} />
    </View>
  );
};

export default React.memo(Page);
