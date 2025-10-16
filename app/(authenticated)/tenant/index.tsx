import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Store } from "@/app/data/models";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import PrimaryButton from "@/components/Buttons/PrimaryButton";
import TextInputComponent from "@/components/TextInput";
import { handleBack } from "@/utils";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import * as FileSystem from "expo-file-system";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { router, Stack } from "expo-router";
import {
  Add,
  ArrowLeft,
  DocumentUpload,
  Image as ImageIcon
} from "iconsax-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import mime from "react-native-mime-types";

const Page = () => {
  const { authData, currentEmployee } = useAuth();
  const [store, setstore] = useState<Store>({} as Store);
  const [name, setname] = useState("");
  const [city, setcity] = useState("");
  const [aboutUs, setaboutUs] = useState("");
  const [instagramProfileUrl, setinstagramProfileUrl] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const imageBottomSheet = useRef<BottomSheet>(null);

  const [loading, setloading] = useState(false);

  const getStore = async () => {
    try {
      const response = await fetch(
        `${Urls.backend}/store?storeId=${currentEmployee?.store.id}`,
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
        setstore(data);
      }
    } catch (error) {}
  };

  useEffect(() => {
    getStore();
  }, [currentEmployee]);

  useEffect(() => {
    if (store && store.id) {
      setname(store.name || "");
      setcity(store.city || "");
      setaboutUs(store.tenant?.aboutUs || "");
      setinstagramProfileUrl(store.tenant?.instagramProfileUrl || "");
    }
  }, [store]);

  const handleUpdateTenant = async () => {
    const response = await fetch(`${Urls.backend}/tenant`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authData?.accessToken}`,
        "TENANT-ID": TenantConfig.tenantId,
      },
      body: JSON.stringify({
        id: store.tenant.id,
        name: store.tenant.name,
        aboutUs: aboutUs,
        logoUrl: store.tenant.logoUrl,
        instagramProfileUrl: instagramProfileUrl,
      }),
    });
  };

  const handleUpdateStore = async () => {
    setloading(true); // Start loading
    try {
      handleUpdateTenant();
      const response = await fetch(`${Urls.backend}/store`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authData?.accessToken}`,
          "TENANT-ID": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          id: store.id,
          name,
          type: store.type,
          tenant: {
            id: store.tenant.id,
            name: store.tenant.name,
            aboutUs: aboutUs,
            logoUrl: store.tenant.logoUrl,
            instagramProfileUrl: instagramProfileUrl,
          },
          city,
          streetAddress: store.streetAddress,
          longitude: store.longitude,
          latitude: store.latitude,
        }),
      });

      if (response.ok) {
        // dispatch(fetchEmployeeById({ id: currentEmployee?.id, accessToken: authData?.accessToken }));
      }
    } catch (error) {
    } finally {
      setloading(false);
      router.back();
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      imageBottomSheet.current?.expand();
    }
  };

  const uploadImage = async (id: number | undefined) => {
    if (!image) {
      Alert.alert("No image selected", "Try again");
      return;
    }

    setUploading(true);

    try {
      const mimeType = mime.lookup(image) || "image/jpeg";

      const fileInfo = await FileSystem.getInfoAsync(image);

      const file = await fetch(image);
      const blob = await file.blob();

      if (!fileInfo.exists || !fileInfo.size) {
        return;
      }

      const response = await fetch(
        `${Urls.backend}/tenant/${currentEmployee?.store.tenant.id}/image`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${authData?.accessToken}`,
            "Content-Type": mimeType,
            "Tenant-Id": TenantConfig.tenantId,
          },
          body: blob,
        }
      );

      if (response.ok) {
        // dispatch(
        //   fetchEmployeeById({
        //     id: currentEmployee?.id,
        //     accessToken: authData?.accessToken,
        //   })
        // );
      } else {
        Alert.alert(
          "Upload failed",
          "Upload was unsuccessful. Please try again"
        );
      }
    } catch (error) {
    } finally {
      setUploading(false);
      imageBottomSheet.current?.close();
      setTimeout(() => {
        router.back();
      }, 100);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View
        style={[
          {
            flex: 1,
            backgroundColor: Colors.white,
          },
        ]}
      >
        <SafeAreaView style={{ backgroundColor: Colors.white }}></SafeAreaView>

        <Stack.Screen
          options={{
            title: currentEmployee?.store.name,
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
              <>
                {loading ? (
                  <ActivityIndicator size="small" color={Colors.black} />
                ) : (
                  <TouchableOpacity onPress={handleUpdateStore}>
                    <Text
                      style={{ fontFamily: "medium", color: Colors.primary }}
                    >
                      Save
                    </Text>
                  </TouchableOpacity>
                )}
              </>
            ),
          }}
        />

        <>
          <View
            style={{
              flex: 1,
              justifyContent: "space-between",
              padding: 16,
            }}
          >
            <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              style={{ flex: 1 }}
            >
              <ScrollView style={{ flex: 1, paddingTop: 20 }}>
                <View style={{ alignSelf: "flex-start" }}>
                  {currentEmployee?.store.tenant.logoUrl ? (
                    <Pressable onPress={pickImage}>
                      <Image
                        cachePolicy={"disk"}
                        source={{ uri: currentEmployee?.store.tenant.logoUrl }}
                        style={{
                          width: 54,
                          height: 54,
                          backgroundColor: Colors.gray,
                          borderRadius: 50,
                        }}
                        transition={150}
                      />

                      <Pressable
                        onPress={pickImage}
                        style={{
                          position: "absolute",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 20,
                          height: 20,
                          shadowColor: Colors.black,
                          shadowOpacity: 0.05,
                          shadowRadius: 10,
                          backgroundColor: Colors.black,
                          right: 0,
                          bottom: 0,
                          borderRadius: 50,
                        }}
                      >
                        <DocumentUpload
                          variant="Bulk"
                          size={10}
                          color={Colors.white}
                        />
                      </Pressable>
                    </Pressable>
                  ) : (
                    <Pressable onPress={pickImage}>
                      <View
                        style={{
                          width: 54,
                          height: 54,
                          borderRadius: 50,
                          backgroundColor: Colors.gray,
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <ImageIcon
                          variant="Bulk"
                          size={18}
                          color={Colors.black}
                        />

                        <Pressable
                          onPress={pickImage}
                          style={{
                            position: "absolute",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 20,
                            height: 20,
                            shadowColor: Colors.black,
                            shadowOpacity: 0.05,
                            shadowRadius: 10,
                            backgroundColor: Colors.black,
                            right: 0,
                            bottom: 0,
                            borderRadius: 50,
                          }}
                        >
                          <DocumentUpload
                            variant="Bulk"
                            size={10}
                            color={Colors.white}
                          />
                        </Pressable>
                      </View>
                    </Pressable>
                  )}
                </View>

                <View style={{ marginTop: 20 }}>
                  <TextInputComponent
                    InputKeyboardType="default"
                    onChange={setname}
                    value={name}
                    placeholder="Name"
                    placeholderColor={Colors.black + "9A"}
                  />

                  <TextInputComponent
                    multiline={true}
                    InputKeyboardType="default"
                    onChange={setaboutUs}
                    value={aboutUs}
                    placeholder="About Us"
                    placeholderColor={Colors.black + "9A"}
                  />

                  <TextInputComponent
                    InputKeyboardType="default"
                    onChange={setcity}
                    value={city}
                    placeholder="City"
                    placeholderColor={Colors.black + "9A"}
                  />

                  <TextInputComponent
                    InputKeyboardType="default"
                    onChange={setinstagramProfileUrl}
                    value={instagramProfileUrl}
                    placeholder="Instagram link"
                    placeholderColor={Colors.black + "9A"}
                  />
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </View>
        </>

        <Portal>
          <ReusableBottomSheet
            backdropPressBehavior="close"
            ref={imageBottomSheet}
            snapPoints={["50%"]}
          >
            <View
              style={{
                display: "flex",
                flex: 1,
                justifyContent: "space-between",
              }}
            >
              <View style={{ marginBottom: 20, flex: 1 }}>
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "medium",
                      color: Colors.black,
                      fontSize: 18,
                    }}
                  >
                    Attach Image
                  </Text>

                  <Pressable onPress={() => imageBottomSheet.current?.close()}>
                    <View
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: 34,
                        height: 34,
                        backgroundColor: Colors.gray,
                        borderRadius: 50,
                      }}
                    >
                      <View style={{ transform: "rotate(-45deg)" }}>
                        <Add variant="Linear" size={20} color={Colors.black} />
                      </View>
                    </View>
                  </Pressable>
                </View>

                {image && (
                  <View
                    style={{
                      position: "relative",
                      padding: 3,
                      marginTop: 20,
                      flex: 1,
                      borderRadius: 28,
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderWidth: 3,
                      borderColor: Colors.gray,
                    }}
                  >
                    <Image
                      source={{ uri: image }}
                      contentFit="cover"
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: 23,
                      }}
                    />
                  </View>
                )}
              </View>

              <View>
                <PrimaryButton
                  loading={uploading}
                  icon={
                    <DocumentUpload
                      size={18}
                      color={Colors.primary}
                      variant="TwoTone"
                    />
                  }
                  label="Attach"
                  onPress={() => uploadImage(currentEmployee?.store.tenant.id)}
                />
              </View>
            </View>
          </ReusableBottomSheet>
        </Portal>
        <SafeAreaView style={{ backgroundColor: Colors.white }}></SafeAreaView>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default React.memo(Page);
