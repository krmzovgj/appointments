import Colors from "@/app/constants/Colors";
import Urls from "@/app/constants/Urls";
import PrimaryButton from "@/components/Buttons/PrimaryButton";
import { saveToken } from "@/utils";
import { router } from "expo-router";
import { Eye, EyeSlash, Login } from "iconsax-react-native";
import React, { useEffect, useState, useCallback } from "react";
import {
  Keyboard,
  Pressable,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useAuth } from "../AuthContext";
import TenantConfig from "../constants/TenantConfig";

const Page = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { person, fetchPerson } = useAuth();
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [isSecure, setIsSecure] = useState(true);

  const toggleSecureEntry = useCallback(() => setIsSecure((prev) => !prev), []);

  const debouncedSetUsername = (text: string) => setUsername(text);
  const debouncedSetPassword = (text: string) => setPassword(text);

  useEffect(() => {
    setDisabled(!(username && password));
  }, [username, password]);

  const handleAuthenticate = useCallback(async () => {
    setLoading(true);
    const controller = new AbortController();
    try {
      const response = await fetch(`${Urls.backend}/authenticate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "TENANT-ID": TenantConfig.tenantId,
        },
        body: JSON.stringify({ username, password }),
        signal: controller.signal,
      });

      if (response.ok) {
        const jsonResponse = await response.json();
        await saveToken(jsonResponse.accessToken, jsonResponse.expiration);
        await fetchPerson(jsonResponse.accessToken, jsonResponse.expiration);
      } else {
        setErrorMessage("Invalid email or password");
      }
    } catch (error) {
      setErrorMessage("Authentication failed");
    } finally {
      setLoading(false);
    }
    return () => controller.abort();
  }, [username, password, fetchPerson]);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={{ flex: 1, backgroundColor: Colors.white }}>
        <SafeAreaView style={{ backgroundColor: Colors.white }} />
        <View style={{ flex: 1, backgroundColor: Colors.white, padding: 16 }}>
          <View
            style={{
              backgroundColor: Colors.white,
              flex: 1,
              justifyContent: "space-between",
              flexDirection: "column",
            }}
          >
            <View>
              <Animated.Text
                entering={FadeInDown.springify().stiffness(200).damping(15)}
                style={{
                  fontFamily: "medium",
                  color: Colors.black,
                  fontSize: 28,
                  marginTop: 4,
                }}
              >
                Log In to Your {"\n"}Account
              </Animated.Text>
              <View style={{ marginTop: 20 }}>
                <TextInput
                  selectionColor={Colors.black + "8A"}
                  value={username}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  onChangeText={debouncedSetUsername}
                  autoCapitalize="none"
                  style={{
                    fontFamily: "medium",
                    borderWidth: emailFocused ? 2 : 1,
                    borderColor: emailFocused
                      ? Colors.black
                      : Colors.black + "1A",
                    color: Colors.black,
                    paddingHorizontal: 20,
                    paddingVertical: 25,
                    borderRadius: 50,
                  }}
                  placeholder="Email"
                  placeholderTextColor={Colors.black + "9A"}
                  autoComplete="username"
                />
                <View
                  style={{
                    borderRadius: 50,
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: 8,
                    paddingHorizontal: 20,
                    borderWidth: passwordFocused ? 2 : 1,
                    borderColor: passwordFocused
                      ? Colors.black
                      : Colors.black + "1A",
                  }}
                >
                  <TextInput
                    value={password}
                    selectionColor={Colors.black + "8A"}
                    onChangeText={debouncedSetPassword}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    placeholder="Password"
                    style={{
                      fontFamily: "medium",
                      color: Colors.black,
                      width: "90%",
                      paddingVertical: 25,
                    }}
                    secureTextEntry={isSecure}
                    placeholderTextColor={Colors.black + "9A"}
                    autoComplete="password"
                  />
                  <Pressable
                    onPress={toggleSecureEntry}
                    style={{
                      flexDirection: "row",
                      position: "absolute",
                      right: 20,
                      height: "100%",
                      alignItems: "center",
                    }}
                  >
                    {isSecure ? (
                      <EyeSlash
                        color={Colors.black}
                        variant="TwoTone"
                        size={21}
                      />
                    ) : (
                      <Eye color={Colors.black} variant="TwoTone" size={21} />
                    )}
                  </Pressable>
                </View>
                <PrimaryButton
                  disabled={disabled}
                  loading={loading}
                  onPress={handleAuthenticate}
                  icon={
                    <Login variant="Linear" size={20} color={Colors.primary} />
                  }
                  label="Log In"
                />
                {errorMessage && (
                  <Text
                    style={{
                      fontFamily: "medium",
                      color: "red",
                      marginTop: 14,
                      marginLeft: 4,
                    }}
                  >
                    {errorMessage}
                  </Text>
                )}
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
                  style={{ fontFamily: "medium", color: Colors.black + "9A" }}
                >
                  Dont have an account?{" "}
                </Text>
                <TouchableOpacity
                  onPress={() => router.push("/(auth)/register/name")}
                >
                  <Text style={{ fontFamily: "medium", color: Colors.black }}>
                    Create Account
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
        <SafeAreaView style={{ backgroundColor: Colors.white }} />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default React.memo(Page);
