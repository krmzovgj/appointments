import Urls from "@/app/constants/Urls";
import { Employee, Person } from "@/app/data/models";
import React, {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
  useEffect,
} from "react";
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  Clipboard,
} from "react-native";
import ReusableBottomSheet from "./BottomSheet";
import { Pressable } from "react-native";
import Colors from "@/app/constants/Colors";
import { ProfilePicture } from "../ProfilePicture";
import { makeCall } from "@/utils";
import PrimaryButton from "../Buttons/PrimaryButton";
import {
  Add,
  ArrowRight,
  Award,
  Call,
  Copy,
  DirectboxReceive,
  EmojiSad,
  Information,
  Sms,
  TickCircle,
  Verify,
} from "iconsax-react-native";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";
import { router } from "expo-router";
import TenantConfig from "@/app/constants/TenantConfig";
import { useAuth } from "@/app/AuthContext";

interface ProfileSheetProps {}

interface Statistics {
  new: number;
  finished: number;
  cancelled: number;
  noShow: number;
}

export interface ProfileSheetRef {
  openProfileSheet: (
    customerId?: string | undefined,
    employeeId?: string | undefined
  ) => void;
}

const ProfileSheet = forwardRef<ProfileSheetRef, ProfileSheetProps>(
  (_, ref) => {
    const profileBottomSheet = useRef<any>(null);
    const [personProfile, setPersonProfile] = useState<
      Person | Employee | null
    >(null);

    const [appointmentStatistics, setappointmentStatistics] = useState(
      {} as Statistics
    );
    const [loadingProfile, setLoadingProfile] = useState(false);
    const [copied, setCopied] = useState(false);

    const { person, authData, currentEmployee } = useAuth();
    const isEmployee = (person: Person | Employee): person is Employee => {
      return (person as Employee).services !== undefined;
    };

    useEffect(() => {
      return () => {
        setPersonProfile(null);
      };
    }, []);

    const startSchedule = () => {
      if (personProfile && isEmployee(personProfile)) {
        profileBottomSheet.current.close();

        setTimeout(() => {
          router.push({
            pathname: "/(authenticated)/(schedule)/select-service",
            params: {
              storeName: personProfile.store.name,
              selectedEmployee: personProfile.id,
              employeeSingular: personProfile.store.type.employeeSingular,
            },
          });
        }, 220);
      }
    };


    const fetchPerson = async (
      customerId: string | undefined,
      employeeId: string | undefined
    ) => {
      setLoadingProfile(true);

      try {
        if (customerId !== undefined) {
          const respose = await fetch(
            `${Urls.backend}/person?personId=${customerId}`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${authData?.accessToken}`,
                "Content-Type": "application/json",
                "TENANT-ID": TenantConfig.tenantId,
              },
            }
          );

          if (respose.ok) {
            const data = await respose.json();
            setPersonProfile(data);
          }
        } else if (employeeId !== undefined) {
          const respose = await fetch(
            `${Urls.backend}/employee?employeeId=${employeeId}`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${authData?.accessToken}`,
                "Content-Type": "application/json",
                "TENANT-ID": TenantConfig.tenantId,
              },
            }
          );

          if (respose.ok) {
            const data = await respose.json();
            setPersonProfile(data);
          }
        }
      } catch (error) {
      } finally {
        setLoadingProfile(false);
      }
    };
    const handleCopyText = async (text: string) => {
      await Clipboard.setString(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    };

    const openProfileSheet = async (
      customerId?: string | undefined,
      employeeId?: string | undefined
    ) => {
      profileBottomSheet.current?.snapToIndex(1);
      await Promise.all([
        fetchPerson(customerId, employeeId),
        getStatistics(customerId, employeeId),
      ]);
    };

    useImperativeHandle(ref, () => ({
      openProfileSheet,
    }));

    const getStatistics = async (
      customerId: string | undefined,
      employeeId: string | undefined
    ) => {
      try {
        if (customerId) {
          const respose = await fetch(
            `${Urls.backend}/appointments/statistics?personId=${customerId}&tenantId=${TenantConfig.tenantId}`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${authData?.accessToken}`,
                "Content-Type": "application/json",
                "TENANT-ID": TenantConfig.tenantId,
              },
            }
          );

          if (respose.ok) {
            const data = await respose.json();
            setappointmentStatistics(data);
          }
        } else if (employeeId) {
          const respose = await fetch(
            `${Urls.backend}/appointments/statistics?personId=${employeeId}`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${authData?.accessToken}`,
                "Content-Type": "application/json",
                "TENANT-ID": TenantConfig.tenantId,
              },
            }
          );

          if (respose.ok) {
            const data = await respose.json();
            setappointmentStatistics(data);
          }
        }
      } catch (error) {}
    };

    return (
      <ReusableBottomSheet
        customPadding={0}
        ref={profileBottomSheet}
        snapPoints={["55%", "88%"]}
        backdropPressBehavior="close"
      >
        {!loadingProfile ? (
          <>
            {personProfile ? (
              <Animated.View entering={FadeIn} style={{ flex: 1 }}>
                <View
                  style={{
                    display: "flex",
                    paddingBottom: 12,
                    paddingHorizontal: 16,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottomColor: Colors.black + "0A",
                    borderBottomWidth: 1,
                  }}
                >
                  <View style={{ width: 34 }}></View>

                  <Text style={{ fontFamily: "medium", color: Colors.black }}>
                    {personProfile.firstName} {personProfile.lastName}
                  </Text>

                  <Pressable
                    onPress={() => profileBottomSheet.current?.close()}
                  >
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

                <ScrollView
                  contentContainerStyle={{
                    flexGrow: 1,
                    paddingHorizontal: 16,
                  }}
                >
                  <View style={{ marginTop: 20 }}>
                    <View style={{ justifyContent: "center" }}>
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <ProfilePicture
                          firstName={personProfile?.firstName}
                          customWidth={78}
                          customHeight={78}
                          customFontSize={28}
                          customerColor={personProfile?.profileColor}
                          employeeColor={personProfile?.profileColor}
                          borderColor={Colors.gray}
                        />

                        <View
                          style={{
                            columnGap: 20,
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-evenly",
                          }}
                        >
                          <View
                            style={{
                              padding: 14,
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          >
                            <View
                              style={{
                                flexDirection: "row",
                                alignItems: "center",
                                columnGap: 6,
                              }}
                            >
                              <DirectboxReceive
                                variant="Bulk"
                                size={28}
                                color={Colors.created}
                              />

                              <Text
                                style={{
                                  fontFamily: "medium",
                                  color: Colors.black,
                                  fontSize: 30,
                                }}
                              >
                                {appointmentStatistics.new}
                              </Text>
                            </View>

                            <Text
                              style={{
                                fontFamily: "medium",
                                fontSize: 12,
                                marginTop: 8,
                                color: Colors.black + "8A",
                              }}
                            >
                              New
                            </Text>
                          </View>

                          <View
                            style={{
                              padding: 14,
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          >
                            <View
                              style={{
                                flexDirection: "row",
                                alignItems: "center",
                                columnGap: 6,
                              }}
                            >
                              <Award
                                variant="Bulk"
                                size={28}
                                color={Colors.finished}
                              />

                              <Text
                                style={{
                                  fontFamily: "medium",
                                  color: Colors.black,
                                  fontSize: 30,
                                }}
                              >
                                {appointmentStatistics.finished}
                              </Text>
                            </View>

                            <Text
                              style={{
                                fontFamily: "medium",
                                fontSize: 12,
                                marginTop: 8,
                                color: Colors.black + "8A",
                              }}
                            >
                              Finished
                            </Text>
                          </View>
                        </View>
                      </View>

                      <View style={{ marginTop: 23 }}>
                        <Text
                          style={{
                            fontFamily: "medium",
                            color: Colors.black,
                            fontSize: 16,
                          }}
                        >
                          {personProfile.firstName} {personProfile.lastName}
                        </Text>

                        <View
                          style={{
                            marginTop: 5,
                            flexDirection: "row",
                            alignItems: "center",
                          }}
                        >
                          {!personProfile.emailVerified ? (
                            <Information
                              style={{ marginRight: 4 }}
                              color={Colors.created}
                              size={15}
                              variant="Bulk"
                            />
                          ) : (
                            <Verify
                              size={15}
                              color={Colors.primary}
                              style={{ marginRight: 4 }}
                              variant="Bold"
                            />
                          )}
                          <Text
                            style={{
                              fontFamily: "medium",
                              color: Colors.black + "8A",
                            }}
                          >
                            {personProfile.email}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <View style={{ marginTop: 40 }}>
                      {personProfile && isEmployee(personProfile) && (
                        <>
                          {personProfile.bio && (
                            <Text
                              style={{
                                fontFamily: "medium",
                                color: Colors.black,
                              }}
                            >
                              Bio
                            </Text>
                          )}
                          {personProfile.bio && (
                            <Text
                              style={{
                                fontFamily: "medium",
                                color: Colors.black + "9A",
                                marginTop: 8,
                              }}
                            >
                              {personProfile.bio}
                            </Text>
                          )}
                        </>
                      )}

                      <View style={{ marginTop: 24, rowGap: 14 }}>
                        {personProfile.mobilePhone && (
                          <Pressable
                            onPress={() => makeCall(personProfile.mobilePhone)}
                            style={{
                              flexDirection: "row",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <View
                              style={{
                                flexDirection: "row",
                                alignItems: "center",
                                columnGap: 12,
                              }}
                            >
                              <View
                                style={{
                                  width: 44,
                                  height: 44,
                                  backgroundColor: Colors.gray,
                                  justifyContent: "center",
                                  alignItems: "center",
                                  borderRadius: 50,
                                }}
                              >
                                <Call
                                  variant="Bulk"
                                  size={18}
                                  color={Colors.black}
                                />
                              </View>

                              <Text
                                style={{
                                  fontFamily: "medium",
                                  color: Colors.black,
                                }}
                              >
                                {personProfile.mobilePhone}
                              </Text>
                            </View>

                            <ArrowRight
                              variant="TwoTone"
                              size={18}
                              color={Colors.black}
                            />
                          </Pressable>
                        )}

                        <Pressable
                          onPress={() => handleCopyText(personProfile.email)}
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <View
                            style={{
                              flexDirection: "row",
                              alignItems: "center",
                              columnGap: 12,
                            }}
                          >
                            <View
                              style={{
                                width: 44,
                                height: 44,
                                backgroundColor: Colors.gray,
                                justifyContent: "center",
                                alignItems: "center",
                                borderRadius: 50,
                              }}
                            >
                              <Sms
                                variant="Bulk"
                                size={18}
                                color={Colors.black}
                              />
                            </View>
                            <Text
                              style={{
                                fontFamily: "medium",
                                color: Colors.black,
                              }}
                            >
                              {personProfile.email}
                            </Text>
                          </View>

                          {copied ? (
                            <Animated.View
                              key={"success"}
                              entering={ZoomIn.springify().duration(250)}
                            >
                              <TickCircle
                                variant="Bold"
                                size={18}
                                color={Colors.black}
                              />
                            </Animated.View>
                          ) : (
                            <Animated.View
                              key={"copy"}
                              entering={ZoomIn.springify().duration(250)}
                            >
                              <Copy
                                variant="Linear"
                                size={18}
                                color={Colors.black}
                              />
                            </Animated.View>
                          )}
                        </Pressable>
                      </View>
                    </View>
                  </View>
                </ScrollView>
              </Animated.View>
            ) : (
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <EmojiSad variant="Bulk" size={72} color={Colors.black} />
                <Text
                  style={{
                    fontFamily: "medium",
                    color: Colors.black + "9A",
                    marginTop: 6,
                    textAlign: "center",
                  }}
                >
                  No account was found with {"\n"}the provided information
                </Text>

                <Pressable onPress={() => profileBottomSheet.current.close()}>
                  <Text
                    style={{
                      marginTop: 30,
                      fontFamily: "medium",
                      color: Colors.black,
                      textAlign: "center",
                    }}
                  >
                    Go back
                  </Text>
                </Pressable>
              </View>
            )}

            {personProfile && isEmployee(personProfile) && (
              <View
                style={{
                  paddingHorizontal: 16,
                }}
              >
                <PrimaryButton
                  onPress={startSchedule}
                  icon={
                    <Add variant="Linear" size={22} color={Colors.primary} />
                  }
                  label="Schedule"
                />
              </View>
            )}
          </>
        ) : (
          <View
            style={{
              flex: 1,
              backgroundColor: Colors.white,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ActivityIndicator size={"small"} color={Colors.black} />
          </View>
        )}
      </ReusableBottomSheet>
    );
  }
);

export default ProfileSheet;
