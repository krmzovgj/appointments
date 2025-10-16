import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  Alert,
  ActivityIndicator,
  StyleSheet,
  Keyboard,
} from "react-native";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import { Add, ArrowRight, Verify, Information } from "iconsax-react-native";
import { OtpInput } from "react-native-otp-entry";
import * as Haptics from "expo-haptics";
import PrimaryButton from "@/components/Buttons/PrimaryButton";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import SuccessBottomSheet from "@/components/BottomSheet/Success";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import Colors from "@/app/constants/Colors";
import { useAuth } from "@/app/AuthContext";

interface EmailVerificationProps {
  emailStatusBottomSheetRef: React.RefObject<BottomSheet>;
  emailOTPBottomSheet: React.RefObject<BottomSheet>;
  successBottomSheet: React.RefObject<BottomSheet>;
}

const EmailVerification = React.memo(
  ({
    emailStatusBottomSheetRef,
    emailOTPBottomSheet,
    successBottomSheet,
  }: EmailVerificationProps) => {
    const { authData, person, fetchPerson } = useAuth();

    const [countdown, setCountdown] = useState(0);
    const [canResend, setCanResend] = useState(true);
    const [loadingCode, setLoadingCode] = useState(false);
    const [verificationCode, setVerificationCode] = useState<string>("");
    const [verificationError, setVerificationError] = useState<string | null>(
      null
    );
    const [expiresAt, setExpiresAt] = useState<string | null>(null);

    useEffect(() => {
      if (expiresAt) {
        const expirationTime = new Date(expiresAt).getTime();
        const timerId = setInterval(() => {
          const now = new Date().getTime();
          const difference = expirationTime - now;
          if (difference > 0) {
            setCountdown(Math.floor(difference / 1000));
          } else {
            setCanResend(true);
            setCountdown(0);
            clearInterval(timerId);
          }
        }, 1000);
        return () => clearInterval(timerId);
      }
    }, [expiresAt]);

    const getEmailVerification = useCallback(async () => {
      setLoadingCode(true);
      setCanResend(false);
      try {
        const response = await fetch(`${Urls.backend}/email-verification`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${authData?.accessToken}`,
            "Tenant-Id": TenantConfig.tenantId,
          },
        });
        if (response.ok) {
          const data = await response.json();
          setExpiresAt(data.expiresAt);
        } else {
          setCanResend(true);
        }
      } catch (error) {
      } finally {
        setLoadingCode(false);
      }
    }, [authData?.accessToken]);

    const formatCountdown = (seconds: number) => {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return `${minutes > 0 ? `${minutes}m ` : ""}${remainingSeconds}s`;
    };

    const onOTPComplete = (text: string) => {
      setVerificationCode(text);
      Keyboard.dismiss();
    };

    const confirmVerificationCode = useCallback(async () => {
      if (verificationCode.length < 6) {
        Alert.alert(
          "Invalid code",
          "The code that has been entered is invalid"
        );
        return;
      } else {
        setLoadingCode(true);
        try {
          const response = await fetch(`${Urls.backend}/email-verification`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${authData?.accessToken}`,
              "Tenant-Id": TenantConfig.tenantId,
            },
            body: JSON.stringify({ code: verificationCode }),
          });
          if (response.ok) {
            emailOTPBottomSheet.current?.close();
            fetchPerson(person?.id!, authData?.accessToken!);
            setTimeout(() => {
              successBottomSheet.current?.expand();
            }, 50);
          } else {
            setVerificationError("The verification code is incorrect.");
          }
        } catch (error) {
        } finally {
          setLoadingCode(false);
        }
      }
    }, [
      verificationCode,
      authData?.accessToken,
      person?.id,
      fetchPerson,
      emailOTPBottomSheet,
      successBottomSheet,
    ]);

    const openEmailOTP = () => {
      Haptics.selectionAsync();
      emailStatusBottomSheetRef.current?.close();
      if (canResend) {
        getEmailVerification();
      }
      setTimeout(() => {
        emailOTPBottomSheet.current?.expand();
      }, 150);
    };

    const closeEmailOTP = () => {
      emailOTPBottomSheet.current?.close();
    };

    const bottomSheetContinue = () => {
      successBottomSheet.current?.close();
    };

    return (
      <Portal>
        <ReusableBottomSheet
          backdropPressBehavior="close"
          ref={emailStatusBottomSheetRef}
          snapPoints={[person?.emailVerified ? "25%" : "40%"]}
        >
          <View style={{ flex: 1 }}>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                borderColor: "transparent",
                borderWidth: 1,
                alignItems: "center",
              }}
            >
              <View>
                <Text
                  style={{
                    fontFamily: "semiBold",
                    fontSize: 11,
                    textTransform: "uppercase",
                    color: Colors.black + "8A",
                  }}
                >
                  Email status
                </Text>
                <Text
                  style={{
                    fontFamily: "medium",
                    fontSize: 16,
                    color: Colors.black,
                  }}
                >
                  Verification
                </Text>
              </View>
              <Pressable
                onPress={() => emailStatusBottomSheetRef.current?.close()}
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
            <View
              style={{
                flex: 1,
                marginTop: 20,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <View>
                <View
                  style={{
                    alignSelf: "flex-start",
                    flexDirection: "row",
                    alignItems: "center",
                    paddingHorizontal: 16,
                    borderRadius: 10,
                    paddingVertical: 8,
                    backgroundColor: Colors.gray,
                    display: "flex",
                  }}
                >
                  {person?.emailVerified ? (
                    <Verify size={18} color={Colors.primary} variant="Bold" />
                  ) : (
                    <Information
                      size={20}
                      color={Colors.created}
                      variant="Bold"
                    />
                  )}
                  <Text
                    style={{
                      marginLeft: 4,
                      fontFamily: "semiBold",
                      fontSize: 12.5,
                      textTransform: "uppercase",
                      color: Colors.black,
                    }}
                  >
                    {person?.emailVerified ? "Verified" : "Unverified"}
                  </Text>
                </View>
                <Text
                  style={{
                    marginLeft: 2,
                    fontFamily: "medium",
                    marginTop: 12,
                    color: Colors.black + "9A",
                  }}
                >
                  Your email address needs to be verified {"\n"}in order to
                  schedule an appointment!
                </Text>
              </View>
              {!person?.emailVerified && (
                <View>
                  <PrimaryButton
                    icon={
                      <ArrowRight
                        size={18}
                        color={Colors.primary}
                        variant="TwoTone"
                      />
                    }
                    label="Start verification"
                    onPress={openEmailOTP}
                  />
                </View>
              )}
            </View>
          </View>
        </ReusableBottomSheet>

        {!person?.emailVerified && (
          <ReusableBottomSheet
            enableDynamicSizing={false}
            backdropPressBehavior="close"
            ref={emailOTPBottomSheet}
            snapPoints={["75%"]}
          >
            <View style={{ display: "flex", alignSelf: "flex-start" }}>
              <Pressable onPress={closeEmailOTP}>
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
            <View
              style={{
                marginTop: 20,
                flex: 1,
                justifyContent: "space-between",
              }}
            >
              <View>
                <Text
                  style={{
                    fontFamily: "semiBold",
                    color: Colors.black,
                    fontSize: 22,
                  }}
                >
                  Email verification
                </Text>
                <Text
                  style={{
                    marginTop: 8,
                    color: Colors.black + "8A",
                    fontFamily: "medium",
                    lineHeight: 18.5,
                  }}
                >
                  Enter the code that has been sent to your email{" "}
                  <Text style={{ fontFamily: "semiBold", color: Colors.black }}>
                    {person?.email}.
                  </Text>
                </Text>
                <OtpInput
                  numberOfDigits={6}
                  autoFocus={false}
                  onFilled={(text) => onOTPComplete(text)}
                  focusColor={Colors.black}
                  textInputProps={{ accessibilityLabel: "One-Time Password" }}
                  theme={{
                    containerStyle: {
                      marginTop: 24,
                      justifyContent: "flex-start",
                      columnGap: 8,
                    },
                    pinCodeContainerStyle: {
                      borderRadius: 14,
                      height: 55,
                      backgroundColor: Colors.gray,
                      borderWidth: 2,
                      borderColor: Colors.gray,
                    },
                    pinCodeTextStyle: {
                      color: Colors.black,
                      fontFamily: "medium",
                      fontSize: 20,
                    },
                  }}
                />
                <View style={{ marginTop: 18 }}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Pressable
                      onPress={getEmailVerification}
                      disabled={!canResend || loadingCode}
                    >
                      <View
                        style={{
                          marginRight: 6,
                          backgroundColor: Colors.gray,
                          paddingHorizontal: 16,
                          borderRadius: 8,
                          paddingVertical: 6,
                          alignItems: "center",
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: "medium",
                            color: Colors.black,
                            fontSize: 13,
                          }}
                        >
                          {canResend
                            ? "Send code"
                            : `Send again in ${formatCountdown(countdown)}`}
                        </Text>
                      </View>
                    </Pressable>
                    {loadingCode && (
                      <ActivityIndicator color={Colors.black} size="small" />
                    )}
                  </View>
                </View>
                {verificationError && (
                  <Text
                    style={{
                      marginTop: 10,
                      color: "red",
                      fontFamily: "medium",
                    }}
                  >
                    {verificationError}
                  </Text>
                )}
              </View>
              <PrimaryButton
                icon={
                  <Verify size={18} color={Colors.primary} variant="Bold" />
                }
                label="Confirm"
                onPress={confirmVerificationCode}
              />
            </View>
          </ReusableBottomSheet>
        )}

        <SuccessBottomSheet
          ref={successBottomSheet}
          onContinue={bottomSheetContinue}
          buttonLabel="Proceed"
          icon={
            <ArrowRight variant="TwoTone" size={18} color={Colors.primary} />
          }
          message={"You have successfully\nverified your email."}
        />
      </Portal>
    );
  }
);

const styles = StyleSheet.create({
  profileIconContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 50,
    backgroundColor: Colors.gray,
  },
});

export default React.memo(EmailVerification);
