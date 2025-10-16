import Colors from "@/app/constants/Colors";
import { Appointment, Person, Store } from "@/app/data/models";
import { router } from "expo-router";
import {
  Add,
  ArrowRight,
  CalendarAdd,
  SliderHorizontal,
} from "iconsax-react-native";
import React, { useCallback } from "react";
import { Dimensions, FlatList, StyleSheet, Text, View } from "react-native";
import PrimaryButton from "../../Buttons/PrimaryButton";
import AppointmentCard from "../../Cards/AppointmentCard";
import SectionHeader from "../../UI/SectionHeader";
import { AppointmentState } from "@/app/hooks/useAppointments";
import * as Haptics from "expo-haptics";

const MemoizedAppointmentCard = React.memo(AppointmentCard);

const UpcomingAppointments = ({
  stores,
  appointments,
  person,
}: {
  stores: Store[];
  appointments: AppointmentState;
  person: Person | null;
}) => {
  const screenWidth = Dimensions.get("window").width;
  const itemWidth = screenWidth * 0.92;

  const renderItem = useCallback(
    ({ item }: { item: Appointment }) => (
      <MemoizedAppointmentCard appointment={item} />
    ),
    [appointments]
  );

  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <SectionHeader
          icon={
            <SliderHorizontal variant="Bold" size={16} color={Colors.black} />
          }
          label="Upcoming Appointments"
        />
        <SectionHeader
          onPress={() => router.push("/appointments")}
          icon={<ArrowRight variant="TwoTone" size={16} color={Colors.black} />}
        />
      </View>

      <View style={{ justifyContent: "center" }}>
        <FlatList
          scrollEnabled={appointments?.totalElements !== 0}
          contentContainerStyle={{
            paddingHorizontal: 16,
            flexGrow: 1,
            marginTop: 12,
            flexDirection: "row",
            alignItems: "center",
          }}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          data={appointments?.elements}
          keyExtractor={(item) => item.id.toString()}
          ItemSeparatorComponent={() => <View style={{ width: 8 }}></View>}
          ListEmptyComponent={() => (
            <View style={{ width: "100%" }}>
              <View
                style={{
                  width: "100%",
                  padding: 25,
                  paddingBottom: 46,
                  borderRadius: 28,
                  overflow: "hidden",
                  position: "relative",
                  backgroundColor: Colors.primary + "15",
                }}
              >
                <Text
                  style={{
                    marginBottom: 4,
                    color: Colors.primary,
                    fontFamily: "bold",
                    textTransform: "lowercase",
                    fontSize: 13,
                  }}
                >
                  {stores[0]?.name}
                </Text>
                <Text
                  style={{
                    fontFamily: "medium",
                    color: Colors.black,
                  }}
                >
                  No upcomming appointments yet, {"\n"}Let's schedule one!
                </Text>

                <View
                  style={{
                    transform: "rotate(-12deg)",
                    position: "absolute",
                    right: -8,
                    bottom: -8,
                  }}
                >
                  <CalendarAdd
                    variant="Bulk"
                    size={68}
                    color={Colors.primary}
                  />
                </View>
              </View>
            </View>
          )}
          renderItem={renderItem}
          snapToInterval={itemWidth + 8}
          decelerationRate="fast"
        />
      </View>

      <View style={{ paddingHorizontal: 16, marginTop: 4 }}>
        <PrimaryButton
          label="Schedule"
          icon={<Add variant="Linear" size={20} color={Colors.primary} />}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push("/(authenticated)/(schedule)/select-employee");
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionContainer: { marginTop: 20 },
  sectionHeader: {
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});

export default React.memo(UpcomingAppointments);
