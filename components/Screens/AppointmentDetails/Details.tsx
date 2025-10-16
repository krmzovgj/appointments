// components/Appointment/AppointmentDetails.tsx
import Colors from "@/app/constants/Colors";
import {
  Appointment,
  AppointmentStatus,
  Person,
  PersonRole,
  Service,
} from "@/app/data/models";
import { formatDateWithMonth } from "@/components/Cards/AppointmentCard";
import { ProfilePicture } from "@/components/ProfilePicture";
import { getDayOfWeek } from "@/utils";
import {
  Archive,
  Award,
  Calendar2,
  CloseCircle,
  TickCircle,
  Timer,
  Wallet,
} from "iconsax-react-native";
import React from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import styles from "./style";
import TenantConfig from "@/app/constants/TenantConfig";

interface AppointmentDetailsProps {
  appointment: Appointment | null;
  services: Service[];
  loading: boolean;
  person: Person | null;
  onOpenProfileSheet: (
    customerId: string | undefined,
    employeeId: string | undefined
  ) => void;
}

const AppointmentDetails: React.FC<AppointmentDetailsProps> = ({
  appointment,
  services,
  loading,
  person,
  onOpenProfileSheet,
}) => {
  const servicesToDisplay = services?.filter((service: any) =>
    appointment?.services.includes(service.id)
  );

  const getStatusName = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.APPROVED:
        return "APPROVED";
      case AppointmentStatus.CANCELLED:
        return "CANCELLED";
      case AppointmentStatus.DECLINED:
        return "DECLINED";
      case AppointmentStatus.CREATED:
        return "CREATED";
      case AppointmentStatus.FINISHED:
        return "FINISHED";
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator
          size="small"
          style={{ marginTop: 10 }}
          color={Colors.black}
        />
      </View>
    );
  }

  const handleOpenProfileSheet = () => {
    if (person?.role === PersonRole.CUSTOMER) {
      onOpenProfileSheet(appointment?.employee?.id, undefined);
    } else {
      onOpenProfileSheet(undefined, appointment?.customer?.id);
    }
  };

  return (
    <View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          position: "relative",
          justifyContent: "space-between",
        }}
      >
        <Pressable
          onPress={handleOpenProfileSheet}
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            flex: 1,
          }}
        >
          {appointment?.customer ? (
            <>
              {person?.role === PersonRole.CUSTOMER ? (
                <ProfilePicture
                  customWidth={54}
                  customHeight={54}
                  employeeColor={appointment?.employee?.profileColor}
                  firstName={appointment?.employee?.firstName}
                  customFontSize={20}
                  imageUrl={appointment?.employee?.imageUrl}
                  borderColor={Colors.gray}
                />
              ) : (
                <ProfilePicture
                  customWidth={54}
                  customHeight={54}
                  customerColor={appointment?.customer?.profileColor}
                  firstName={appointment?.customer?.firstName}
                  customFontSize={20}
                  imageUrl={appointment?.customer.imageUrl}
                  borderColor={Colors.gray}
                />
              )}
            </>
          ) : (
            <ProfilePicture
              customWidth={54}
              customHeight={54}
              firstName={appointment?.customerName}
              customFontSize={20}
              borderColor={Colors.gray}
            />
          )}
          <View style={{ marginLeft: 14, flex: 1 }}>
            {person?.role === PersonRole.CUSTOMER ? (
              <Text
                style={{
                  fontFamily: "medium",
                  textTransform: "uppercase",
                  fontSize: 11,
                  color: Colors.black + "8A",
                }}
              >
                {appointment?.employee.store?.type.employeeSingular}
              </Text>
            ) : (
              <Text
                style={{
                  fontFamily: "medium",
                  textTransform: "uppercase",
                  fontSize: 11,
                  color: Colors.black + "8A",
                }}
              >
                Customer
              </Text>
            )}
            {person?.role === PersonRole.CUSTOMER ? (
              <Text
                style={{
                  fontFamily: "medium",
                  fontSize: 22,
                  textTransform: "capitalize",
                  color: Colors.black,
                }}
              >
                {appointment?.employee?.firstName}
              </Text>
            ) : (
              <>
                {appointment?.customer ? (
                  <Text
                    style={{
                      fontFamily: "medium",
                      fontSize: 18,
                      textTransform: "capitalize",
                      color: Colors.black,
                    }}
                  >
                    {appointment?.customer?.firstName}{" "}
                    {appointment?.customer?.lastName}
                  </Text>
                ) : (
                  <Text
                    style={{
                      fontFamily: "medium",
                      fontSize: 18,
                      textTransform: "capitalize",
                      color: Colors.black,
                    }}
                  >
                    {appointment?.customerName}
                  </Text>
                )}
              </>
            )}
          </View>
        </Pressable>
        <Text
          style={{ fontFamily: "regular", fontSize: 44, color: Colors.black }}
        >
          {appointment?.startTime}
        </Text>
      </View>

      <View style={{ gap: 10, marginTop: 24 }}>
        <View style={{ gap: 10, display: "flex", flexDirection: "row" }}>
          <View style={{ gap: 10, flex: 1 }}>
            <View style={styles.smallCardContainer}>
              <View style={styles.iconContainer}>
                <Calendar2 variant="TwoTone" size={22} color={Colors.black} />
              </View>
              <Text style={styles.itemSubLabel}>DATE</Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  columnGap: 4,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    columnGap: 7,
                    alignItems: "center",
                  }}
                >
                  <Text style={styles.itemValue}>
                    {getDayOfWeek(appointment?.date).slice(0, 3)}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "bold",
                      fontSize: 12,
                      top: 2,
                      lineHeight: 0,
                      color: Colors.black + "9A",
                    }}
                  >
                    /
                  </Text>
                  <Text
                    style={styles.itemValue}
                  >{`${formatDateWithMonth(appointment?.date)}`}</Text>
                </View>
              </View>
            </View>
            <View style={styles.smallCardContainer}>
              <View style={styles.iconContainer}>
                <Wallet variant="TwoTone" size={22} color={Colors.black} />
              </View>
              <Text style={styles.itemSubLabel}>PRICE</Text>
              <Text style={styles.itemValue}>{TenantConfig.currency}{appointment?.price}</Text>
            </View>
          </View>
          <View style={[styles.smallCardContainer, { flex: 1 }]}>
            <View
              style={[
                styles.iconContainer,
                { width: "100%", borderRadius: 22 },
              ]}
            >
              <Archive variant="TwoTone" size={22} color={Colors.black} />
            </View>
            <View>
              <Text style={styles.itemSubLabel}>SERVICE</Text>
              {servicesToDisplay.map((service: Service, index: number) => (
                <Text key={index} style={styles.itemValue}>
                  <Text style={{ fontFamily: "black" }}>∙</Text> {service?.name}
                </Text>
              ))}
            </View>
          </View>
        </View>
        <View
          style={[
            styles.smallCardContainer,
            { flexDirection: "row", alignItems: "center" },
          ]}
        >
          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor:
                  appointment?.status === AppointmentStatus.APPROVED
                    ? Colors.approved + "1A"
                    : appointment?.status === AppointmentStatus.CREATED
                      ? Colors.created + "1A"
                      : appointment?.status === AppointmentStatus.FINISHED
                        ? Colors.finished + "1A"
                        : appointment?.status === AppointmentStatus.DECLINED ||
                            appointment?.status === AppointmentStatus.CANCELLED
                          ? Colors.cancel + "1A"
                          : "",
                marginBottom: 0,
              },
            ]}
          >
            {appointment?.status === AppointmentStatus.CREATED && (
              <Timer variant="Bulk" size={22} color={Colors.created} />
            )}
            {appointment?.status === AppointmentStatus.APPROVED && (
              <TickCircle variant="Bulk" color={Colors.approved} size={22} />
            )}
            {appointment?.status === AppointmentStatus.FINISHED && (
              <Award variant="Bulk" color={Colors.finished} size={22} />
            )}
            {appointment?.status === AppointmentStatus.CANCELLED && (
              <CloseCircle variant="Bold" color={Colors.cancel} size={22} />
            )}
            {appointment?.status === AppointmentStatus.DECLINED && (
              <CloseCircle variant="Bold" color={Colors.cancel} size={22} />
            )}
          </View>
          <View style={{ marginLeft: 16 }}>
            <Text style={styles.itemSubLabel}>STATUS</Text>
            <Text style={styles.itemValue}>
              {getStatusName(appointment?.status)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default AppointmentDetails;
