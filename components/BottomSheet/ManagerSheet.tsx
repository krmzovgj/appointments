import { View, Text, StyleSheet, FlatList } from "react-native";
import React from "react";
import { router } from "expo-router";
import { Add, ArrowRight } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
import { Image } from "expo-image";
import { Pressable } from "react-native";
import Building from "@/assets/icons/Building";
import PeopleIcon from "@/assets/icons/People";
import Menu from "@/assets/icons/Menu";
import Timer from "@/assets/icons/Timer";
import CalendarIcon from "@/assets/icons/Calendar";
import { useAuth } from "@/app/AuthContext";
import ReusableBottomSheet from "./BottomSheet";
import { now } from "@/utils";

const ManagerSheet = ({
  handleRoute,
  managerSheet,
}: {
  handleRoute: () => void;
  managerSheet: any;
}) => {
  const { currentEmployee } = useAuth();

  const cards = [
    {
      id: 1,
      icon: <Building />,
      color: Colors.white,
      logoUrl: currentEmployee?.store?.tenant?.logoUrl,
      label: currentEmployee?.store.name,
      value: "About us",
      url: "/(authenticated)/tenant",
    },

    {
      id: 2,
      color: Colors.white,
      icon: <PeopleIcon />,
      label: currentEmployee?.store?.type?.employeesPlural,
      value: "Employees",
      url: "/(authenticated)/employees",
    },

    {
      id: 3,
      color: Colors.white,
      icon: <Menu />,
      label: "Menu",
      value: "Our services",
      url: "/(authenticated)/menu",
    },

    {
      id: 4,
      color: Colors.white,
      icon: <CalendarIcon />,
      label: "Weekly schedule",
      value: "Working hours",
      url: "/(authenticated)/workingHours",
    },

    {
      id: 5,
      color: Colors.white,
      icon: <Timer />,
      label: "Absence",
      value: "Off-Duty",
      url: "/(authenticated)/absence",
    },
  ];

  const closeAndRoute = (item: any) => {
    handleRoute();
    setTimeout(() => {
      router.push({
        pathname: item.url as any,
      });
    }, 220);
  };

  return (
    <ReusableBottomSheet
      customPadding={0}
      backdropPressBehavior="close"
      snapPoints={["75%"]}
      ref={managerSheet}
    >
      <View style={styles.managerSheetContainer}>
        <View style={styles.managerSheetHeader}>
          <View>
            <Text style={styles.managerSheetTime}>{now}</Text>
            <Text style={styles.managerSheetTitle}>Admin dashboard</Text>
          </View>
          <Pressable onPress={() => managerSheet.current?.close()}>
            <View style={styles.closeButton}>
              <View style={styles.closeIcon}>
                <Add variant="Linear" size={20} color={Colors.black} />
              </View>
            </View>
          </Pressable>
        </View>
        <View style={styles.managerSheetContent}>
          <View style={{}}>
            <FlatList
              style={{
                paddingHorizontal: 16,
                backgroundColor: Colors.gray,
                borderRadius: 26,
              }}
              data={cards}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => closeAndRoute(item)}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingVertical: 18,
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    {item?.logoUrl ? (
                      <Image
                        cachePolicy={"disk"}
                        style={{ width: 46, height: 46, borderRadius: 50 }}
                        source={{ uri: item?.logoUrl }}
                      />
                    ) : (
                      <View
                        style={[
                          styles.iconContainer,
                          { backgroundColor: item.color },
                        ]}
                      >
                        {item.icon}
                      </View>
                    )}

                    <View style={styles.cardTextContainer}>
                      <Text style={styles.cardValue}>{item.value}</Text>
                      <Text style={styles.cardText}>{item.label}</Text>
                    </View>
                  </View>

                  <ArrowRight
                    variant="TwoTone"
                    size={18}
                    color={Colors.black}
                  />
                </Pressable>
              )}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={() => (
                <View
                  style={{
                    height: 1,
                    width: "80%",
                    alignSelf: "flex-end",
                    backgroundColor: Colors.black + "0A",
                  }}
                ></View>
              )}
            />
          </View>
        </View>
      </View>
    </ReusableBottomSheet>
  );
};

export default React.memo(ManagerSheet);

const styles = StyleSheet.create({
  iconContainer: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 50,
  },
  cardTextContainer: {
    marginLeft: 16,
  },
  cardValue: {
    fontFamily: "semiBold",
    color: Colors.black + "9A",
    textTransform: "uppercase",
    fontSize: 10,
  },
  cardText: {
    fontFamily: "medium",
    fontSize: 16,
    color: Colors.black,
    textTransform: "capitalize",
  },
  managerSheetContainer: { flex: 1 },
  managerSheetHeader: {
    marginBottom: 10,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderBottomColor: Colors.gray,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  managerSheetTime: {
    fontFamily: "medium",
    textTransform: "capitalize",
    color: Colors.black + "9A",
  },
  managerSheetTitle: {
    fontFamily: "medium",
    fontSize: 16,
    color: Colors.black,
  },
  closeButton: {
    justifyContent: "center",
    alignItems: "center",
    width: 34,
    height: 34,
    backgroundColor: Colors.gray,
    borderRadius: 50,
  },
  closeIcon: { transform: [{ rotate: "-45deg" }] },
  managerSheetContent: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
});
