import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import { Absence } from "@/app/data/models";
import { useStores } from "@/app/hooks/useStores";
import { AbsenceList } from "@/components/Screens/Absence/AbsenceList";
import { EmptyState } from "@/components/Screens/Absence/EmptyState";
import { SettingsBottomSheet } from "@/components/Screens/Absence/SettingsSheet";
import { handleBack } from "@/utils";
import BottomSheet from "@gorhom/bottom-sheet";
import * as Haptics from "expo-haptics";
import { router, Stack, useFocusEffect } from "expo-router";
import { AddCircle, ArrowLeft } from "iconsax-react-native";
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
  SafeAreaView,
  TouchableOpacity,
  View,
} from "react-native";

const Page = () => {
  const [selectedAbsence, setSelectedAbsence] = useState<Absence | null>(null);
  const { authData, currentEmployee, person } = useAuth();
  const settingsSheet = useRef<BottomSheet>(null);
  const [individualAbsences, setIndividualAbsences] = useState<Absence[]>([]);
  const [collectiveAbsences, setCollectiveAbsences] = useState<Absence[]>([]);
  const [loading, setLoading] = useState(false);
  const { stores, fetchStores } = useStores(authData?.accessToken!);
  
  const combinedAbsences = useMemo(
    () => [...individualAbsences, ...collectiveAbsences],
    [individualAbsences, collectiveAbsences]
  );

  const handleSelectAbsence = useCallback((item: Absence) => {
    Haptics.selectionAsync();
    setSelectedAbsence(item);
    settingsSheet.current?.expand();
  }, []);

  const fetchIndividualAbsences = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${Urls.backend}/absences?employeeId=${person?.id}`,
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
        setIndividualAbsences(data);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }, [person?.id, authData?.accessToken]);

  const fetchCollectiveAbsences = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${Urls.backend}/absences?storeId=${stores[0]?.id}`,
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
        setCollectiveAbsences(data);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }, [stores, authData?.accessToken]);

  const deleteAbsence = useCallback(
    async (absenceId: string) => {
      try {
        const response = await fetch(
          `${Urls.backend}/absence?absenceId=${absenceId}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${authData?.accessToken}`,
              "TENANT-ID": TenantConfig.tenantId,
            },
          }
        );
        if (response.ok) {
          await Promise.all([
            fetchIndividualAbsences(),
            fetchCollectiveAbsences(),
          ]);
        }
      } catch (error) {}
    },
    [authData?.accessToken, fetchIndividualAbsences, fetchCollectiveAbsences]
  );

  const handleDeleteAbsence = useCallback(
    (absenceId: string) => {
      Alert.alert(
        "Delete absence",
        "Are you sure you want to delete the absence?",
        [
          { text: "No", style: "default" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => deleteAbsence(absenceId),
          },
        ]
      );
    },
    [deleteAbsence]
  );

  useEffect(() => {
    fetchStores();
  }, [authData, fetchStores]);

  useFocusEffect(
    useCallback(() => {
      if (stores.length > 0) {
        fetchIndividualAbsences();
        fetchCollectiveAbsences();
      }
    }, [stores, fetchIndividualAbsences, fetchCollectiveAbsences])
  );

  const editAbsence = useCallback(() => {
    settingsSheet.current?.close();
    setTimeout(() => {
      router.push({
        pathname: "/absence/newAbsence",
        params: { absence: JSON.stringify(selectedAbsence), edit: true },
      } as any);
    }, 100);
  }, [selectedAbsence]);

  const newAbsence = useCallback(() => {
    router.push({
      pathname: "/absence/newAbsence",
      params: { tenantId: currentEmployee?.store.tenant.id },
    });
  }, [currentEmployee?.store.tenant.id]);

  const headerLeft = useMemo(
    () => (
      <TouchableOpacity onPress={handleBack}>
        <ArrowLeft variant="Linear" size={24} color={Colors.black} />
      </TouchableOpacity>
    ),
    []
  );

  const headerRight = useMemo(
    () => (
      <TouchableOpacity onPress={newAbsence}>
        <AddCircle variant="Bold" size={27} color={Colors.black} />
      </TouchableOpacity>
    ),
    [newAbsence]
  );

  return (
    <View style={{ flex: 1, backgroundColor: Colors.gray }}>
      <Stack.Screen
        options={{
          title: "Absence",
          headerStyle: { backgroundColor: Colors.white },
          headerTitleStyle: { color: Colors.black, fontFamily: "medium" },
          headerLeft: () => headerLeft,
          headerRight: () => headerRight,
        }}
      />
      {loading ? (
        <View
          style={{
            backgroundColor: Colors.white,
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ActivityIndicator size="small" color={Colors.black} />
        </View>
      ) : (
        <View style={{ flex: 1, padding: 16, backgroundColor: Colors.white }}>
          {combinedAbsences.length === 0 ? (
            <EmptyState />
          ) : (
            <AbsenceList
              absences={combinedAbsences}
              onSelectAbsence={handleSelectAbsence}
            />
          )}
        </View>
      )}
      <SettingsBottomSheet
        settingsSheet={settingsSheet}
        selectedAbsence={selectedAbsence}
        onEdit={editAbsence}
        onDelete={handleDeleteAbsence}
      />
      <SafeAreaView style={{ backgroundColor: Colors.white }} />
    </View>
  );
};

export default React.memo(Page);
