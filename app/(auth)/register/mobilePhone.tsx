import Colors from "@/app/constants/Colors";
import PrimaryButton from "@/components/Buttons/PrimaryButton";
import CountryCodeBottomSheet from "@/components/CountryPhoneCodes";
import BottomSheet from "@gorhom/bottom-sheet";
import { Portal } from "@gorhom/portal";
import { useIsFocused } from "@react-navigation/native";
import { router, useLocalSearchParams } from "expo-router";
import { ArrowRight, TickCircle } from "iconsax-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  Pressable,
  SafeAreaView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View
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
  const { firstName, lastName, email } = useLocalSearchParams();
  const [mobilePhone, setmobilePhone] = useState("");
  const [disabled, setdisabled] = useState(true);

  const [selectedCountryCode, setSelectedCountryCode] = useState("+1"); // Default to US
  const bottomSheetRef = useRef<BottomSheet>(null);

  const handleCountryCodeSelect = (code: string) => {
    setSelectedCountryCode(code);
    bottomSheetRef.current?.close(); // Close the bottom sheet after selection
  };

  const [errorMessage, seterrorMessage] = useState<string | null>(null);

  const [checkMobilePhone, setcheckMobilePhone] = useState(false);

  const [mobilePhoneFocused, setmobilePhoneFocused] = useState(false);

  useEffect(() => {
    if (mobilePhone) {
      setdisabled(false);
    } else {
      setdisabled(true);
    }
  }, [mobilePhone]);

  useEffect(() => {
    const mobilePhoneRegex = /^\d+$/;

    if (mobilePhone !== "" && mobilePhoneRegex.test(mobilePhone)) {
      setcheckMobilePhone(true);
    } else {
      setcheckMobilePhone(false);
    }
  }, [mobilePhone]);

  const continueRegister = () => {
    if (!checkMobilePhone) {
      seterrorMessage("Enter a valid phone number");
      return;
    }
    router.push({
      pathname: "/register/password",
      params: {
        firstName,
        lastName,
        email,
        mobilePhone: `${selectedCountryCode} ${mobilePhone}`,
      },
    });
  };

  const progress = useSharedValue(0.5); // Initial value is 0%

  const isFocused = useIsFocused(); // To detect when the screen enters

  useEffect(() => {
    if (isFocused) {
      progress.value = withDelay(
        150, // 500ms delay before animation starts
        withTiming(0.75, {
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
      <SafeAreaView style={{ backgroundColor: Colors.white }}></SafeAreaView>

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
                    marginLeft: 6,

                    fontFamily: "medium",
                    color: Colors.black,
                    fontSize: 28,
                  }}
                >
                  Add Your Contact {"\n"}Number
                </Animated.Text>
              </View>

              <View
                style={{
                  marginTop: 20,
                  flexDirection: "row",
                  alignItems: "center",
                  columnGap: 6,
                }}
              >
                <Pressable
                  onPress={() => bottomSheetRef.current?.expand()}
                  style={{
                    paddingVertical: 24,
                    paddingHorizontal: 30,
                    borderRadius: 50,
                    borderWidth: 1,
                    borderColor: Colors.black + "1A",
                  }}
                >
                  <Text style={{ fontFamily: "medium", color: Colors.black }}>
                    {selectedCountryCode}
                  </Text>
                </Pressable>

                <View
                  style={{
                    borderRadius: 50,
                    display: "flex",
                    flexDirection: "row",
                    flex: 1,
                    alignItems: "center",
                    paddingHorizontal: 20,
                    borderWidth: mobilePhoneFocused ? 2 : 1,
                    borderColor: mobilePhoneFocused
                      ? Colors.black
                      : Colors.black + "1A",
                  }}
                >
                  <TextInput
                    value={mobilePhone}
                    selectionColor={Colors.black + "8A"}
                    onChangeText={(text) => setmobilePhone(text)}
                    onFocus={() => setmobilePhoneFocused(true)}
                    onBlur={() => setmobilePhoneFocused(false)}
                    style={[
                      {
                        fontFamily: "medium",
                        paddingVertical: 25,
                        width: "90%",
                        color: Colors.black,
                      },
                    ]}
                    placeholder="Phone number"
                    placeholderTextColor={Colors.black + "9A"}
                  />

                  {checkMobilePhone && (
                    <Animated.View
                      exiting={FadeOut.springify().duration(300)}
                      entering={ZoomIn.springify().delay(100).duration(200)}
                      style={{ position: "absolute", right: 20 }}
                    >
                      <TickCircle
                        variant="Bulk"
                        size={20}
                        color={Colors.primary}
                      />
                    </Animated.View>
                  )}
                </View>
              </View>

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

              <PrimaryButton
                onPress={continueRegister}
                disabled={disabled}
                icon={
                  <ArrowRight
                    variant="TwoTone"
                    size={18}
                    color={Colors.primary}
                  />
                }
                label="Continue"
              />
            </View>
          </View>
        </TouchableWithoutFeedback>

        <Portal>
          <CountryCodeBottomSheet
            selectedCode={selectedCountryCode}
            ref={bottomSheetRef}
            onSelect={handleCountryCodeSelect}
          />
        </Portal>
      </View>

      <SafeAreaView style={{ backgroundColor: Colors.white }}></SafeAreaView>
    </View>
  );
};

export default React.memo(Page);
