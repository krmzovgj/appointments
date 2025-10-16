import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import Urls from "@/app/constants/Urls";
import SuccessBottomSheet from "@/components/BottomSheet/Success";
import PrimaryButton from "@/components/Buttons/PrimaryButton";
import { saveToken } from "@/utils";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import { useIsFocused } from "@react-navigation/native";
import { router, useLocalSearchParams } from "expo-router";
import {
  Add,
  ArrowRight,
  Eye,
  EyeSlash,
  TickCircle
} from "iconsax-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  Pressable,
  SafeAreaView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Animated, {
  Easing,
  FadeInDown,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
  ZoomIn,
} from "react-native-reanimated";

const Page = () => {
  const { firstName, lastName, email, mobilePhone } = useLocalSearchParams();
  const [password, setpassword] = useState("");
  const [disabled, setdisabled] = useState(true);

  const { fetchPerson } = useAuth();
  const [authLoading, setauthLoading] = useState(false);
  const [errorMessage, seterrorMessage] = useState<string | null>(null);
  const [checkpassword, setcheckpassword] = useState(false);
  const [passwordFocused, setpasswordFocused] = useState(false);
  const [loading, setloading] = useState(false);
  const bottomSheetRef = useRef<BottomSheet>(null);

  useEffect(() => {
    if (password) {
      setdisabled(false);
    } else {
      setdisabled(true);
    }
  }, [password]);

  useEffect(() => {
    const passwordRegex = /(?=.*[A-Z])/;

    if (
      password !== "" &&
      passwordRegex.test(password) &&
      password.length >= 6
    ) {
      setcheckpassword(true);
    } else {
      setcheckpassword(false);
    }
  }, [password]);

  const handleAuthenticate = async () => {
    try {
      setauthLoading(true);
      const response = await fetch(`${Urls.backend}/authenticate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "TENANT-ID": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          username: email,
          password,
        }),
      });

      if (response.ok) {
        const jsonResponse = await response.json();
        await saveToken(jsonResponse.accessToken, jsonResponse.expiration);
        await fetchPerson(jsonResponse.accessToken, jsonResponse.expiration);
        router.replace("/(authenticated)/(tabs)/home");
      } else {
        router.replace("/(auth)/sign-in");
      }
    } catch (error) {
    } finally {
      setauthLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!checkpassword) {
      seterrorMessage(
        "The password must contain at least 6 characters and one uppercase character"
      );
      return;
    }

    try {
      setloading(true);
      const response = await fetch(`${Urls.backend}/customer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "TENANT-ID": TenantConfig.tenantId,
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          mobilePhone,
          password,
          role: "CUSTOMER",
          tenant: {
            id: TenantConfig.tenantId,
          },
        }),
      });

      if (response.ok) {
        Keyboard.dismiss();
        bottomSheetRef.current?.expand();
      } else {
        seterrorMessage("Problem occurred, try again later");
      }
    } catch (error) {
    } finally {
      setloading(false);
    }
  };

  const [isSecure, setIsSecure] = useState(true);
  const toggleSecureEntry = () => {
    setIsSecure(!isSecure);
  };

  const progress = useSharedValue(0.75); // Initial value is 0%

  const isFocused = useIsFocused(); // To detect when the screen enters

  useEffect(() => {
    if (isFocused) {
      progress.value = withDelay(
        150, // 500ms delay before animation starts
        withTiming(1, {
          duration: 800,
          easing: Easing.out(Easing.cubic), // Apply cubic easing
        })
      );
    } else {
      progress.value = withTiming(0, {
        duration: 300,
      });
    }
  }, [isFocused]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${progress.value * 100}%`,
    };
  });

  return (
    <View
      style={[
        {
          flex: 1,
          backgroundColor: Colors.white,
        },
      ]}
    >
      <SafeAreaView style={{ backgroundColor: Colors.white }} />

      <View
        style={{
          flex: 1,
          backgroundColor: Colors.white,
          padding: 16,
        }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View
            style={{
              height: "100%",
              justifyContent: "space-between",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <View>
              <View style={{}}>
                <View
                  style={{
                    width: "100%",
                    position: "relative",
                    borderRadius: 50,
                    backgroundColor: Colors.gray,
                    height: 8,
                    marginBottom: 50,
                  }}
                >
                  <Animated.View
                    style={[
                      animatedStyle,
                      {
                        position: "absolute",
                        height: 8,
                        backgroundColor: Colors.black, // You can replace Colors.black
                        borderRadius: 50,
                      },
                    ]}
                  />
                </View>

                <Animated.Text
                  entering={FadeInDown.springify()}
                  style={{
                    fontFamily: "medium",
                    color: Colors.black,
                    fontSize: 28,
                    marginLeft: 6,
                    marginTop: 4,
                  }}
                >
                  Set a Secure {"\n"}Password
                </Animated.Text>
              </View>

              <View style={{ marginTop: 20 }}>
                <View
                  style={{
                    borderRadius: 50,
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    paddingHorizontal: 20,
                    borderWidth: passwordFocused ? 2 : 1,
                    borderColor: passwordFocused
                      ? Colors.black
                      : Colors.black + "1A",
                  }}
                >
                  <TextInput
                    autoFocus={true}
                    value={password}
                    selectionColor={Colors.black + "8A"}
                    onChangeText={(text) => setpassword(text)}
                    onFocus={() => setpasswordFocused(true)}
                    onBlur={() => setpasswordFocused(false)}
                    placeholder="Password"
                    style={[
                      {
                        fontFamily: "medium",
                        color: Colors.black,
                        width: "90%",
                        paddingVertical: 25,
                      },
                    ]}
                    secureTextEntry={isSecure}
                    placeholderTextColor={Colors.black + "9A"}
                    autoComplete="password"
                  />

                  {checkpassword && (
                    <Animated.View
                      exiting={FadeOut.springify().duration(300)}
                      entering={ZoomIn.springify().delay(100).duration(200)}
                      style={{ position: "absolute", right: 50 }}
                    >
                      <TickCircle
                        variant="Bulk"
                        size={20}
                        color={Colors.primary}
                      />
                    </Animated.View>
                  )}

                  <Pressable
                    onPress={toggleSecureEntry}
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      position: "absolute",
                      right: 20,
                      height: "100%",
                      alignItems: "center",
                    }}
                  >
                    {isSecure ? (
                      <View>
                        <EyeSlash
                          color={Colors.black}
                          variant="TwoTone"
                          size={21}
                        />
                      </View>
                    ) : (
                      <View>
                        <Eye color={Colors.black} variant="TwoTone" size={21} />
                      </View>
                    )}
                  </Pressable>
                </View>

                <PrimaryButton
                  onPress={handleRegister}
                  disabled={disabled}
                  loading={loading}
                  icon={
                    <Add variant="Linear" size={18} color={Colors.primary} />
                  }
                  label="Create account"
                />

                {errorMessage && (
                  <Text
                    style={{
                      fontFamily: "medium",
                      color: "red",
                      marginTop: 10,
                      marginLeft: 4,
                    }}
                  >
                    {errorMessage}
                  </Text>
                )}
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </View>

      <SafeAreaView style={{ backgroundColor: Colors.white }}></SafeAreaView>

      <Portal>
        <SuccessBottomSheet
          loading={authLoading}
          ref={bottomSheetRef}
          onContinue={handleAuthenticate}
          buttonLabel="Proceed"
          icon={
            <ArrowRight variant="TwoTone" size={18} color={Colors.primary} />
          }
          message={"You have successfully \ncreated your profile."}
        />
      </Portal>
    </View>
  );
};

export default React.memo(Page);
