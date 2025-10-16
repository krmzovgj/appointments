import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Category } from "@/app/data/models";
import { CategoryList } from "@/components/Screens/Categories/CategoryList";
import { EmptyState } from "@/components/Screens/Categories/EmptyState";
import { CategorySettingsSheet } from "@/components/Screens/Categories/SettingsSheet";
import { handleBack } from "@/utils";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import * as Haptics from "expo-haptics";
import { router, Stack, useFocusEffect } from "expo-router";
import { AddCircle, ArrowLeft } from "iconsax-react-native";
import React, { useCallback, useRef, useState } from "react";
import { ActivityIndicator, Alert, Pressable, SafeAreaView, TouchableOpacity, View } from "react-native";

const Page = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const { authData, currentEmployee } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const settingsSheet = useRef<BottomSheet>(null);

  const fetchCategories = useCallback(async () => {
    const controller = new AbortController();
    try {
      setLoading(true);
      const response = await fetch(`${Urls.backend}/categories?tenantId=${TenantConfig.tenantId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${authData?.accessToken}`,
          "Tenant-Id": TenantConfig.tenantId,
        },
        signal: controller.signal,
      });
      if (response.ok) {
        const data = await response.json();
        setCategories(data.elements);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
    return () => controller.abort();
  }, [authData]);

  useFocusEffect(useCallback(() => { fetchCategories(); }, [fetchCategories]));

  const handleDeleteCategory = useCallback((item: Category) => {
    Alert.alert("Delete category", `Are you sure you want to delete ${item.name}?`, [
      { text: "No" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const controller = new AbortController();
          try {
            await fetch(`${Urls.backend}/category?categoryId=${item.id}`, {
              method: "DELETE",
              headers: {
                Authorization: `Bearer ${authData?.accessToken}`,
                "TENANT-ID": TenantConfig.tenantId,
              },
              signal: controller.signal,
            });
            fetchCategories();
          } catch (error) {
          }
          return () => controller.abort();
        },
      },
    ]);
  }, [authData, fetchCategories]);

  const selectCategory = useCallback((category: Category) => {
    Haptics.selectionAsync();
    setSelectedCategory(category);
    settingsSheet.current?.expand();
  }, []);

  const newCategory = useCallback(() => {
    router.push({ pathname: "/menu/newCategory", params: { tenantId: currentEmployee?.store.tenant.id } });
  }, [currentEmployee]);

  const editCategory = useCallback(() => {
    settingsSheet.current?.close();
    setTimeout(() => {
      router.push({ pathname: "/menu/newCategory", params: { edit: true, categoryId: JSON.stringify(selectedCategory?.id) } } as any);
    }, 100);
  }, [selectedCategory]);

  const openServices = useCallback((item: Category) => {
    router.push({ pathname: "/menu/services", params: { categoryId: item?.id, categoryName: item?.name } });
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.gray }}>
      <SafeAreaView style={{ backgroundColor: Colors.gray }} />
      <Stack.Screen options={{
        title: "Category Menu",
        headerStyle: { backgroundColor: Colors.white },
        headerTitleStyle: { color: Colors.black, fontFamily: "medium" },
        headerLeft: () => <TouchableOpacity onPress={handleBack}><ArrowLeft variant="Linear" size={24} color={Colors.black} /></TouchableOpacity>,
        headerRight: () => <Pressable onPress={newCategory}><AddCircle variant="Bold" size={27} color={Colors.black} /></Pressable>,
      }} />
      <View style={{ flex: 1 }}>
        <View style={{ flex: 1, backgroundColor: Colors.white }}>
          {loading ? (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}><ActivityIndicator size="small" color={Colors.black} /></View>
          ) : (
            categories.length === 0 ? <EmptyState onCreateCategory={newCategory} /> : <CategoryList categories={categories} onSelectCategory={selectCategory} onOpenServices={openServices} />
          )}
        </View>
      </View>
      <Portal>
        <CategorySettingsSheet sheetRef={settingsSheet} selectedCategory={selectedCategory} onEditCategory={editCategory} onDeleteCategory={handleDeleteCategory} />
      </Portal>
      <SafeAreaView style={{ backgroundColor: Colors.white }} />
    </View>
  );
};

export default React.memo(Page);