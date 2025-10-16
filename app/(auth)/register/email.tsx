import Colors from "@/app/constants/Colors";
import PrimaryButton from "@/components/Buttons/PrimaryButton";
import { useIsFocused } from "@react-navigation/native";
import { router, useLocalSearchParams } from "expo-router";
import { ArrowRight, TickCircle } from "iconsax-react-native";
import React, { useEffect, useState } from "react";
import {
  Keyboard,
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
  const { firstName, lastName } = useLocalSearchParams();
  const [email, setemail] = useState("");
  const [disabled, setdisabled] = useState(true);

  const [errorMessage, seterrorMessage] = useState<string | null>(null);

  const [checkEmail, setcheckEmail] = useState(false);

  const [emailFocused, setemailFocused] = useState(false);

  useEffect(() => {
    if (email) {
      setdisabled(false);
    } else {
      setdisabled(true);
    }
  }, [email]);

  useEffect(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email !== "" && emailRegex.test(email)) {
      setcheckEmail(true);
    } else {
      setcheckEmail(false);
    }
  }, [email]);

  const continueRegister = () => {
    if (!checkEmail) {
      seterrorMessage("Enter a vaild email address");
      return;
    }
    router.push({
      pathname: "/register/mobilePhone",
      params: {
        firstName,
        lastName,
        email,
      },
    });
  };

  const progress = useSharedValue(0.25); // Initial value is 0%

  const isFocused = useIsFocused(); // To detect when the screen enters

  useEffect(() => {
    if (isFocused) {
      progress.value = withDelay(
        150, // 500ms delay before animation starts
        withTiming(0.5, {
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
                    marginBottom: 4,
                    marginLeft: 6,
                    fontSize: 16,
                    fontFamily: "medium",
                    color: Colors.black + "9A",
                  }}
                >
                  Hello, {firstName}
                </Animated.Text>
                <Animated.Text
                  entering={FadeInDown.springify().delay(100)}
                  style={{
                    marginLeft: 6,

                    fontFamily: "medium",
                    color: Colors.black,
                    fontSize: 28,
                  }}
                >
                  Up Ahead Is Your Email {"\n"}Address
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
                    borderWidth: emailFocused ? 2 : 1,
                    borderColor: emailFocused
                      ? Colors.black
                      : Colors.black + "1A",
                  }}
                >
                  <TextInput
                    autoFocus={true}
                    value={email}
                    selectionColor={Colors.black + "8A"}
                    onChangeText={(text) => setemail(text)}
                    onFocus={() => setemailFocused(true)}
                    onBlur={() => setemailFocused(false)}
                    style={[
                      {
                        fontFamily: "medium",
                        paddingVertical: 25,
                        color: Colors.black,
                        width: "90%",
                      },
                    ]}
                    placeholder="Email"
                    placeholderTextColor={Colors.black + "9A"}
                  />

                  {checkEmail && (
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
            </View>
          </View>
        </TouchableWithoutFeedback>
      </View>

      <SafeAreaView style={{ backgroundColor: Colors.white }}></SafeAreaView>
    </View>
  );
};

export default React.memo(Page);
