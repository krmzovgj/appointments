import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Category } from "@/app/data/models";
import TextInputComponent from "@/components/TextInput";
import { handleBack } from "@/utils";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const Page = () => {
  const { edit, categoryId } = useLocalSearchParams();
  const [loading, setloading] = useState(false);
  const [name, setname] = useState("");

  const { authData, currentEmployee } = useAuth();

  const [category, setcategory] = useState<Category | null>(null);
  const [categories, setcategories] = useState<Category[]>([]);

  useEffect(() => {
    if (category) {
      setname(category?.name);
    }
  }, [category]);

  useEffect(() => {
    if (categoryId) {
      const getCategory = async () => {
        const response = await fetch(
          `${Urls.backend}/category?categoryId=${categoryId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${authData?.accessToken}`,
              "Content-Type": "application/json",
              "TENANT-ID": TenantConfig.tenantId,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setcategory(data);
        }
      };

      getCategory();
    }
  }, [categoryId]);

  const handleAddCategory = async () => {
    if (name === "") {
      Alert.alert("Fill in the required fields");
      return;
    }

    try {
      setloading(true);
      const response = await fetch(`${Urls.backend}/category`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${authData?.accessToken}`,
          "Content-Type": "application/json",
          "TENANT-ID": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          name: name,
          order: categories?.length + 1,
          tenant: currentEmployee?.store.tenant,
        }),
      });
    } catch (error) {
    } finally {
      // dispatch(
      //   fetchCategories({
      //     tenantId: currentEmployee.store.tenant.id,
      //     accessToken: authData?.accessToken,
      //   })
      // );
      setloading(false);
      router.back();
    }
  };

  const handleEditCategory = async () => {
    if (name === "") {
      Alert.alert("Fill in the required fields");
      return;
    }

    try {
      setloading(true);
      const response = await fetch(`${Urls.backend}/category`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${authData?.accessToken}`,
          "Content-Type": "application/json",
          "TENANT-ID": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          id: category?.id,
          order: category?.order,
          name: name,
          tenant: currentEmployee?.store.tenant,
        }),
      });
    } catch (error) {
    } finally {
      // dispatch(
      //   fetchCategories({
      //     tenantId: currentEmployee.store.tenant.id,
      //     accessToken: authData?.accessToken,
      //   })
      // );
      setloading(false);
      router.back();
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.white }}>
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
          title: edit ? "Category" : "New Category",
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
                  onPress={edit ? handleEditCategory : handleAddCategory}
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
        <View>
          <ScrollView
            style={{
              paddingHorizontal: 16,
            }}
          >
            <View style={{ gap: 8 }}>
              <TextInputComponent
                autofocus={true}
                value={name}
                onChange={setname}
                placeholder="Name"
                placeholderColor={Colors.black + "9A"}
                InputKeyboardType="default"
              />
            </View>
          </ScrollView>

          <SafeAreaView style={{ backgroundColor: Colors.black }} />
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default React.memo(Page);
