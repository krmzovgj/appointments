import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import ColorPickerBottomSheet from "@/components/Screens/Profile/ColorPicker";
import DeleteAccountBottomSheet from "@/components/Screens/Profile/DeleteAccount";
import EditableField from "@/components/Screens/Profile/EditFields";
import ProfileSection from "@/components/Screens/Profile/ProfileSection";
import { handleBack, removeToken } from "@/utils";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import { router, Stack } from "expo-router";
import { ArrowLeft } from "iconsax-react-native";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Alert, Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type EditableFieldType = "firstName" | "lastName" | "email" | "mobilePhone";

const Page = () => {
  const { person, authData, fetchPerson, clearAuthData } = useAuth();
  const insets = useSafeAreaInsets();

  const [loadingCloseAccount, setLoadingCloseAccount] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [isEditing, setIsEditing] = useState<Record<EditableFieldType, boolean>>({
    firstName: false,
    lastName: false,
    email: false,
    mobilePhone: false,
  });
  const [inputValues, setInputValues] = useState<Record<EditableFieldType, string | undefined>>({
    firstName: person?.firstName,
    lastName: person?.lastName,
    email: person?.email,
    mobilePhone: person?.mobilePhone,
  });

  const colorsSheetRef = useRef<BottomSheet>(null);
  const closeAccountRef = useRef<BottomSheet>(null);

  const toggleEdit = useCallback((field: EditableFieldType) => {
    setIsEditing((prev) => ({ ...prev, [field]: !prev[field] }));
  }, []);

  const handleInputChange = useCallback((field: EditableFieldType, value: string) => {
    setInputValues((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSelectColor = useCallback((color: string) => {
    setSelectedColor(color);
  }, []);

  const updatePerson = useCallback(async () => {
    try {
      setUpdateLoading(true);
      const response = await fetch(`${Urls.backend}/person?personId=${person?.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authData?.accessToken}`,
          "TENANT-ID": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          firstName: inputValues.firstName,
          lastName: inputValues.lastName,
          email: inputValues.email,
          mobilePhone: inputValues.mobilePhone,
          profileColor: selectedColor !== "" ? selectedColor : person?.profileColor,
        }),
      });
      if (response.ok) {
        if (inputValues.email !== person?.email) {
          await removeToken();
          router.replace("/(auth)");
        } else {
          router.back();
          fetchPerson(authData?.accessToken ?? null, authData?.expiration ?? null);
        }
      }
    } catch (error) {
    } finally {
      setUpdateLoading(false);
    }
  }, [person, authData, fetchPerson, inputValues, selectedColor]);

  const handleDeleteProfile = useCallback(async () => {
    try {
      setLoadingCloseAccount(true);
      const response = await fetch(`${Urls.backend}/person?personId=${person?.id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${authData}`,
          "Content-Type": "application/json",
          "Tenant-Id": TenantConfig.tenantId,
        },
      });
      if (response.ok) {
        await removeToken();
        router.replace("/(auth)");
        clearAuthData();
      }
    } catch (error) {
    } finally {
      setLoadingCloseAccount(false);
    }
  }, [person?.id, authData, clearAuthData]);

  const confirmDeleteProfile = useCallback(() => {
    Alert.alert("Delete account", "Click 'Delete' to confirm profile deletion", [
      { text: "No" },
      { text: "Delete", style: "destructive", onPress: handleDeleteProfile },
    ]);
  }, [handleDeleteProfile]);

  const headerLeft = useMemo(() => (
    <TouchableOpacity onPress={handleBack}>
      <ArrowLeft variant="Linear" size={24} color={Colors.black} />
    </TouchableOpacity>
  ), []);

  const headerRight = useMemo(() => (
    updateLoading ? (
      <ActivityIndicator size="small" color={Colors.black} />
    ) : (
      <TouchableOpacity onPress={updatePerson}>
        <Text style={{ fontFamily: "medium", color: Colors.primary }}>Save</Text>
      </TouchableOpacity>
    )
  ), [updateLoading, updatePerson]);

  return (
    <>
      <View style={{ flex: 1, backgroundColor: Colors.gray }}>
        <SafeAreaView style={{ backgroundColor: Colors.gray }} />
        <Stack.Screen options={{
          title: "Profile",
          headerStyle: { backgroundColor: Colors.white },
          headerTitleStyle: { color: Colors.black, fontFamily: "medium" },
          headerLeft: () => headerLeft,
          headerRight: () => headerRight,
        }} />
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "position"}
          keyboardVerticalOffset={Platform.OS === "ios" ? insets.top + 44 : 0}
          style={{ flex: 1 }}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView
              contentContainerStyle={{ flexGrow: 1, paddingBottom: insets.bottom }}
              showsVerticalScrollIndicator={false}
              style={{ paddingTop: insets.top + (Platform.OS === "ios" ? 44 : 56), paddingHorizontal: 16, backgroundColor: Colors.white }}
              keyboardDismissMode="on-drag"
            >
              <View style={{ flex: 1, display: "flex", justifyContent: "space-between", flexDirection: "column", backgroundColor: Colors.white }}>
                <View style={{ flex: 1 }}>
                  <ProfileSection
                    firstName={person?.firstName}
                    lastName={person?.lastName}
                    email={person?.email}
                    profileColor={person?.profileColor}
                    selectedColor={selectedColor}
                    imageUrl={person?.imageUrl}
                    onColorPress={() => colorsSheetRef.current?.expand()}
                  />
                  <View style={{ marginTop: 24 }}>
                    {(["firstName", "lastName", "email", "mobilePhone"] as EditableFieldType[]).map((field) => (
                      <EditableField
                        key={field}
                        field={field}
                        value={inputValues[field]}
                        isEditing={isEditing[field]}
                        onToggleEdit={toggleEdit}
                        onChangeText={handleInputChange}
                      />
                    ))}
                  </View>
                </View>
              </View>
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
        <SafeAreaView style={{ backgroundColor: Colors.white }} />
      </View>
      <Portal>
        <DeleteAccountBottomSheet closeAccountRef={closeAccountRef} loading={loadingCloseAccount} onConfirm={confirmDeleteProfile} />
        <ColorPickerBottomSheet colorsSheetRef={colorsSheetRef} selectedColor={selectedColor} onSelectColor={handleSelectColor} />
      </Portal>
    </>
  );
};

export default React.memo(Page);