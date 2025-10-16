import { Employee, Store } from "@/app/data/models";
import { Portal } from "@gorhom/portal";
import { EmojiNormal, Profile2User } from "iconsax-react-native";
import React, { useCallback, useRef } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import ProfileSheet, { ProfileSheetRef } from "../../BottomSheet/ProfileSheet";
import EmployeeCard from "../../Cards/EmployeeCard";
import SectionHeader from "../../UI/SectionHeader";
import Colors from "@/app/constants/Colors";
import { FlashList } from "@shopify/flash-list";

const MemoizedEmployeeCard = React.memo(EmployeeCard);

const Employees = ({
  loading,
  stores,
  employees,
}: {
  loading: boolean;
  employees: Employee[];
  stores: Store[];
}) => {
  const profileSheetRef = useRef<ProfileSheetRef>(null);

  const openProfileSheet = useCallback(
    (customerId?: string, employeeId?: string) => {
      profileSheetRef.current?.openProfileSheet(customerId, employeeId);
    },
    []
  );

  const renderEmployeeItem = useCallback(
    ({ item }: { item: Employee }) => (
      <MemoizedEmployeeCard
        item={item}
        openProfile={() => openProfileSheet(undefined, item.id)}
      />
    ),
    [openProfileSheet]
  );

  const renderEmptyEmployees = useCallback(() => {
    return (
      <View style={styles.emptyContainer}>
        <EmojiNormal variant="Bulk" size={64} color={Colors.black} />
        <Text style={styles.emptyText}>
          There are no available {"\n"}
          {stores[0]?.type.employeesPlural} at the moment
        </Text>
      </View>
    );
  }, [stores]);

  const keyExtractor = useCallback((item: Employee) => item.id.toString(), []);

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={Colors.black} />
        </View>
      ) : (
        <View style={styles.contentContainer}>
          <View style={styles.employeesContainer}>
            <SectionHeader
              icon={
                <Profile2User variant="Bold" size={16} color={Colors.black} />
              }
              label={stores[0]?.name || "Loading..."}
            />
            {employees?.length > 0 ? (
              <FlashList
                estimatedItemSize={82}
                scrollEnabled={false}
                data={employees}
                renderItem={renderEmployeeItem}
                keyExtractor={keyExtractor}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                contentContainerStyle={styles.employeeList}
              />
            ) : (
              renderEmptyEmployees()
            )}
          </View>
          <Portal>
            <ProfileSheet ref={profileSheetRef} />
          </Portal>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, // Takes full available height from parent
  },
  loadingContainer: {
    flex: 1, // Takes full height when loading
    justifyContent: "center",
    alignItems: "center",
  },
  contentContainer: {
    flex: 1, // Ensures content takes full height when not loading
  },
  employeesContainer: {
    marginTop: 22,
    flex: 1, // Allows this to grow within contentContainer
    paddingHorizontal: 16,
  },
  employeeList: {
    paddingTop: 12,
  },
  separator: {
    height: 6,
  },
  emptyContainer: {
    flex: 1, // Takes remaining space
    justifyContent: "center",
    alignItems: "center",
    marginTop: 32,
  },
  emptyText: {
    fontFamily: "medium",
    marginTop: 10,
    color: Colors.black,
    textAlign: "center",
  },
});

export default React.memo(Employees);
