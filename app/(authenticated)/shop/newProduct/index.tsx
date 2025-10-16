import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Product } from "@/app/data/models";
import useShop from "@/app/hooks/useShop";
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
  const { edit, productId, tenantId } = useLocalSearchParams();

  const { authData } = useAuth();

  const { handleRefresh } = useShop();
  const [product, setproduct] = useState<Product>({} as Product);
  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<number>();
  const [description, setDescription] = useState<string>("");
  const [quantity, setquantity] = useState<number>();

  const [loading, setloading] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const response = await fetch(
        `${Urls.backend}/product?productId=${productId}`,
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
        setproduct(data);
      }
    };
    fetchProduct();
  }, [edit]);

  useEffect(() => {
    if (product && edit) {
      setName(product?.name);
      setPrice(product?.price);
      setquantity(product?.quantity);
      setDescription(product?.description);
    }
  }, [product, edit]);

  const handleAddProduct = async () => {
    if (!name && !price) {
      Alert.alert("Fill in the required fields");
      return;
    }
    try {
      setloading(true);
      const response = await fetch(`${Urls.backend}/product`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authData?.accessToken}`,
          "TENANT-ID": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          name,
          price,
          quantity,
          description,
          tenant: {
            id: TenantConfig.tenantId,
          },
        }),
      });
    } catch (error) {
    } finally {
      setloading(false);
      router.back();
    }
  };

  const handleEditProduct = async () => {
    setloading(true);
    try {
      const response = await fetch(`${Urls.backend}/product`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${authData?.accessToken}`,
          "Content-Type": "application/json",
          "Tenant-Id": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          id: product?.id,
          name,
          price,
          description,
          quantity,
          imageUrl: product?.imageUrl,
          tenant: {
            id: tenantId,
            name: product?.tenant.name,
            aboutUs: product?.tenant.aboutUs,
            logoUrl: product?.tenant.logoUrl,
          },
        }),
      });
    } catch (error) {
    } finally {
      router.back();
      setloading(false);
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
          title: edit ? "Product" : "New Product",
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
                  onPress={edit ? handleEditProduct : handleAddProduct}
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
            contentContainerStyle={{
              flexGrow: 1,
            }}
            style={{
              paddingHorizontal: 16,
              backgroundColor: Colors.white,
            }}
          >
            <View
              style={{
                justifyContent: "space-between",
                flex: 1,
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
                        InputKeyboardType="default"
                        value={name}
                        placeholderColor={Colors.black + "9A"}
                        placeholder="Name"
                        onChange={setName}
                      />
                    </View>

                    <View style={{ flex: 1 }}>
                      <TextInputComponent
                        InputKeyboardType="number-pad"
                        value={price?.toString()}
                        placeholderColor={Colors.black + "9A"}
                        placeholder={`Price (${TenantConfig.currency})`}
                        onChange={setPrice}
                      />
                    </View>
                  </View>

                  <TextInputComponent
                    InputKeyboardType="number-pad"
                    value={quantity?.toString()}
                    placeholderColor={Colors.black + "9A"}
                    placeholder="Quantity"
                    onChange={setquantity}
                  />

                  <TextInputComponent
                    multiline={true}
                    InputKeyboardType="default"
                    value={description}
                    placeholderColor={Colors.black + "9A"}
                    placeholder="Description"
                    onChange={setDescription}
                  />
                </View>
              </View>
            </View>
          </ScrollView>

          <SafeAreaView style={{ backgroundColor: Colors.white }} />
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default React.memo(Page);
