import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Category, Service } from "@/app/data/models";
import { EmptyServiceState } from "@/components/Screens/Services/EmptyState";
import { ServiceList } from "@/components/Screens/Services/ServiceList";
import { ServiceSettingsSheet } from "@/components/Screens/Services/SettingsSheet";
import { capitalizeTitle, handleBack } from "@/utils";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import * as Haptics from "expo-haptics";
import {
  router,
  Stack,
  useFocusEffect,
  useLocalSearchParams,
} from "expo-router";
import { AddCircle, ArrowLeft } from "iconsax-react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SafeAreaView,
  TouchableOpacity,
  View,
} from "react-native";

const Page = () => {
  const { categoryId, categoryName } = useLocalSearchParams();
  const { authData, currentEmployee } = useAuth();
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const settingsSheet = useRef<BottomSheet>(null);

  useEffect(() => {
    const getCategory = async () => {
      try {
        const response = await fetch(
          `${Urls.backend}/category?categoryId=${categoryId}`,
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
          setCategory(data);
        }
      } catch (error) {}
    };
    getCategory();
  }, [categoryId, authData]);

  const parsedCategoryId = Array.isArray(categoryId)
    ? categoryId[0]
    : categoryId;

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${Urls.backend}/services?categoryId=${parsedCategoryId}`,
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
        setServices(data.elements);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchServices();
    }, [parsedCategoryId, authData])
  );

  const handleDeleteService = useCallback(
    (item: Service) => {
      Alert.alert(
        "Delete service",
        ` Are you sure you want to delete ${item.name}?`,
        [
          { text: "No" },
          {
            text: "Delete",
            style: "destructive",
            onPress: async () => {
              try {
                await fetch(`${Urls.backend}/service?serviceId=${item.id}`, {
                  method: "DELETE",
                  headers: {
                    Authorization: `Bearer ${authData?.accessToken}`,
                    "TENANT-ID": TenantConfig.tenantId,
                  },
                });
              } catch (error) {
              } finally {
                fetchServices();
              }
            },
          },
        ]
      );
    },
    [authData, fetchServices]
  );

  const editService = () => {
    settingsSheet.current?.close();
    setTimeout(() => {
      router.push({
        pathname: "/menu/newService",
        params: {
          categoryId,
          edit: true,
          serviceId: JSON.stringify(selectedService?.id),
        },
      } as any);
    }, 100);
  };

  const newService = () => {
    router.push({
      pathname: "/menu/newService",
      params: {
        tenantId: currentEmployee?.store.tenant.id,
        categoryId,
        category: JSON.stringify(category),
      },
    });
  };

  const selectService = useCallback((service: Service) => {
    Haptics.selectionAsync();
    setSelectedService(service);
    settingsSheet.current?.expand();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.gray }}>
      <SafeAreaView style={{ backgroundColor: Colors.gray }} />
      <Stack.Screen
        options={{
          title: capitalizeTitle(categoryName, ""),
          headerStyle: {
            backgroundColor: Colors.white,
          },
          headerTitleStyle: {
            color: Colors.black,
            fontFamily: "medium",
          },
          headerLeft: () => (
            <TouchableOpacity onPress={handleBack}>
              <ArrowLeft variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <Pressable onPress={newService}>
              <AddCircle variant="Bold" size={27} color={Colors.black} />
            </Pressable>
          ),
        }}
      />
      <View style={{ flex: 1 }}>
        {loading ? (
          <View
            style={{ backgroundColor: Colors.white, flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <ActivityIndicator size={"small"} color={Colors.black} />
          </View>
        ) : (
          <View style={{ flex: 1, padding: 16, backgroundColor: Colors.white }}>
            {services.length === 0 ? (
              <EmptyServiceState
                categoryName={categoryName}
                tenantId={TenantConfig.tenantId}
                categoryId={categoryId}
                category={category}
              />
            ) : (
              <ServiceList
                services={services}
                onSelectService={selectService}
              />
            )}
          </View>
        )}
      </View>
      <Portal>
        <ServiceSettingsSheet
          sheetRef={settingsSheet}
          selectedService={selectedService}
          onEditService={editService}
          onDeleteService={handleDeleteService}
        />
      </Portal>
      <SafeAreaView style={{ backgroundColor: Colors.white }} />
    </View>
  );
};

export default React.memo(Page);
