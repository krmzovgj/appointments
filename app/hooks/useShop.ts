import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Alert } from "react-native";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system";
import mime from "react-native-mime-types";
import { useAuth } from "@/app/AuthContext";
import Urls from "@/app/constants/Urls";
import TenantConfig from "@/app/constants/TenantConfig";
import { Product, Store } from "@/app/data/models";
import BottomSheet from "@gorhom/bottom-sheet";
import * as ImageManipulator from "expo-image-manipulator";

const useShop = () => {
  const settingsSheet = useRef<BottomSheet>(null);
  const imageBottomSheet = useRef<BottomSheet>(null);

  const { authData, person, currentEmployee } = useAuth();
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [filter, setFilter] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product>(
    {} as Product
  );
  const [stores, setStores] = useState<Store[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [image, setImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [selectProductImage, setSelectProductImage] = useState<Product>(
    {} as Product
  );

  const filteredProducts = useMemo(() => {
    if (!filter) return products;
    switch (filter) {
      case "highToLow":
        return [...products].sort((a, b) => b.price - a.price);
      case "lowToHigh":
        return [...products].sort((a, b) => a.price - b.price);
      case "available":
        return products.filter((product) => product.quantity > 0);
      default:
        return products;
    }
  }, [products, filter]);

  const fetchProducts = useCallback(async (skipLoading: boolean = false) => {
    try {
      if (!skipLoading) setLoading(true);
      const response = await fetch(
        `${Urls.backend}/products?tenantId=${TenantConfig.tenantId}`,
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
        setProducts(data as Product[]);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    fetchProducts();
    setRefreshing(false);
  }, []);

  const selectProduct = useCallback((product: Product) => {
    Haptics.selectionAsync();
    setSelectedProduct(product);
    settingsSheet.current?.expand();
  }, []);

  const handleDeleteProduct = useCallback(
    (item: Product) => {
      Alert.alert(
        "Delete product",
        `Are you sure you want to delete ${item.name}?`,
        [
          { text: "No" },
          {
            text: "Delete",
            style: "destructive",
            onPress: async () => {
              try {
                const response = await fetch(
                  `${Urls.backend}/product?productId=${item.id}`,
                  {
                    method: "DELETE",
                    headers: {
                      Authorization: `Bearer ${authData?.accessToken}`,
                      "Tenant-Id": TenantConfig.tenantId,
                    },
                  }
                );
                if (response.ok) {
                  fetchProducts(true);
                }
              } catch (error) {}
            },
          },
        ]
      );
    },
    [authData?.accessToken]
  );

  const compressImage = async (uri: string) => {
    try {
      const manipulatedImage = await ImageManipulator.manipulateAsync(
        uri,
        [{ resize: { width: 600 } }],
        { compress: 0.65 }
      );
      return manipulatedImage.uri;
    } catch (error) {
      return uri;
    }
  };

  const pickImage = useCallback(async (item: Product) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) {
      const optimizedUri = await compressImage(result.assets[0].uri);
      setImage(optimizedUri);
      imageBottomSheet.current?.expand();
      setSelectProductImage(item);
    }
  }, []);

  const uploadImage = useCallback(
    async (id: string) => {
      if (!image) {
        Alert.alert("No image selected", "Try again.");
        return;
      }
      setUploading(true);
      try {
        const mimeType = mime.lookup(image) || "image/jpeg";
        const fileInfo = await FileSystem.getInfoAsync(image);
        const file = await fetch(image);
        const blob = await file.blob();
        if (!fileInfo.exists || !fileInfo.size) return;
        const response = await fetch(`${Urls.backend}/product/${id}/image`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${authData?.accessToken}`,
            "Content-Type": mimeType,
            "TENANT-ID": TenantConfig.tenantId,
          },
          body: blob,
        });
        if (response.ok) {
          fetchProducts();
        } else {
          Alert.alert(
            "Attachment failed",
            "Upload was unsuccessful. Please try again."
          );
        }
      } catch (error) {
      } finally {
        setUploading(false);
        imageBottomSheet.current?.close();
      }
    },
    [image, authData?.accessToken]
  );

  const newProduct = () => {
    router.push("/shop/newProduct");
  };

  const editProduct = () => {
    settingsSheet.current?.close();
    setTimeout(() => {
      router.push({
        pathname: "/shop/newProduct",
        params: {
          edit: "true",
          tenantId: currentEmployee?.store.tenant.id,
          productId: JSON.stringify(selectedProduct.id),
        },
      });
    }, 150);
  };

  const deleteProduct = () => {
    handleDeleteProduct(selectedProduct);
    settingsSheet.current?.close();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    settingsSheet,
    imageBottomSheet,
    person,
    currentEmployee,
    refreshing,
    loading,
    filter,
    setFilter,
    selectedProduct,
    products: filteredProducts,
    image,
    uploading,
    selectProductImage,
    handleRefresh,
    selectProduct,
    pickImage,
    uploadImage,
    newProduct,
    editProduct,
    deleteProduct,
  };
};

export default useShop;
