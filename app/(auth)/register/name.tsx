import {
  View,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import { router } from "expo-router";
import { ArrowRight, Login, TickCircle } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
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
import SecondaryButton from "@/components/Buttons/SecondaryButton";
import PrimaryButton from "@/components/Buttons/PrimaryButton";
import { SafeAreaView } from "react-native";
import { useIsFocused } from "@react-navigation/native";

const Page = () => {
  const [firstName, setfirstName] = useState("");
  const [lastName, setlastName] = useState("");
  const [disabled, setdisabled] = useState(true);

  const [errorMessage, seterrorMessage] = useState<string | null>(null);

  const [checkFirstName, setCheckFirstName] = useState(false);
  const [checkLastName, setcheckLastName] = useState(false);

  const [firstNameFocused, setfirstNameFocused] = useState(false);
  const [lastNameFocused, setlastNameFocused] = useState(false);

  useEffect(() => {
    if (firstName.trim() && lastName.trim()) {
      setdisabled(false);
    } else {
      setdisabled(true);
    }
  }, [firstName, lastName]);

  useEffect(() => {
    const nameRegex = /^[\p{L}\s'-]+$/u;

    if (firstName.trim() !== "" && nameRegex.test(firstName)) {
      setCheckFirstName(true);
    } else {
      setCheckFirstName(false);
    }

    if (lastName.trim() !== "" && nameRegex.test(lastName)) {
      setcheckLastName(true);
    } else {
      setcheckLastName(false);
    }
  }, [firstName, lastName]);

  const continueRegister = () => {
    if (!checkFirstName) {
      seterrorMessage("Enter a vaild first name");
      return;
    }

    if (!checkLastName) {
      seterrorMessage("Enter a valid last name");
      return;
    }

    router.push({
      pathname: "/register/email",
      params: {
        firstName,
        lastName,
      },
    });
  };

  const progress = useSharedValue(0); // Initial value is 0%

  const isFocused = useIsFocused(); // To detect when the screen enters

  useEffect(() => {
    if (isFocused) {
      progress.value = withDelay(
        150, // 500ms delay before animation starts
        withTiming(0.25, {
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
              flex: 1,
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
                  Let’s Start with {"\n"}Your Name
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
                    borderWidth: firstNameFocused ? 2 : 1,
                    borderColor: firstNameFocused
                      ? Colors.black
                      : Colors.black + "1A",
                  }}
                >
                  <TextInput
                    onFocus={() => setfirstNameFocused(true)}
                    onBlur={() => setfirstNameFocused(false)}
                    value={firstName}
                    selectionColor={Colors.black + "8A"}
                    onChangeText={(text) => setfirstName(text)}
                    autoCorrect={false}
                    style={[
                      {
                        textTransform: "capitalize",
                        fontFamily: "medium",
                        width: "90%",
                        color: Colors.black,
                        paddingVertical: 25,
                      },
                    ]}
                    placeholder="First name"
                    placeholderTextColor={Colors.black + "9A"}
                  />

                  {checkFirstName && (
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

                <View
                  style={{
                    borderRadius: 50,
                    marginTop: 6,
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    paddingHorizontal: 20,
                    borderWidth: lastNameFocused ? 2 : 1,
                    borderColor: lastNameFocused
                      ? Colors.black
                      : Colors.black + "1A",
                  }}
                >
                  <TextInput
                    onFocus={() => setlastNameFocused(true)}
                    onBlur={() => setlastNameFocused(false)}
                    value={lastName}
                    autoCorrect={false}
                    selectionColor={Colors.black + "8A"}
                    onChangeText={(text) => setlastName(text)}
                    style={[
                      {
                        textTransform: "capitalize",
                        fontFamily: "medium",
                        width: "90%",
                        color: Colors.black,
                        paddingVertical: 25,
                      },
                    ]}
                    placeholder="Last name"
                    placeholderTextColor={Colors.black + "9A"}
                  />

                  {checkLastName && (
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

              <View
                style={{
                  alignItems: "center",
                  alignSelf: "center",
                  flexDirection: "row",
                  marginTop: 40,
                }}
              >
                <Text
                  style={{
                    fontFamily: "medium",

                    color: Colors.black + "9A",
                  }}
                >
                  Already have an account? {""}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    router.push("/(auth)/sign-in");
                  }}
                >
                  <Text style={{ fontFamily: "medium", color: Colors.black }}>
                    Log In
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </View>
      <SafeAreaView style={{ backgroundColor: Colors.white }}></SafeAreaView>
    </View>
  );
};

export default React.memo(Page);
