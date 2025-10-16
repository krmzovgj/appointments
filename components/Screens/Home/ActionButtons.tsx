import Colors from "@/app/constants/Colors";
import { Store } from "@/app/data/models";
import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import {
  CalendarAdd,
  Instagram,
  Location,
  ShoppingCart,
} from "iconsax-react-native";
import React, { useCallback } from "react";
import { Alert, Linking, Pressable, View } from "react-native";

const ActionButtons = ({ stores }: { stores: Store[] }) => {
  const openIg = async () => {
    await WebBrowser.openBrowserAsync(stores[0].tenant.instagramProfileUrl);
  };

  const openLocation = useCallback(() => {
    if (stores[0]?.latitude && stores[0]?.longitude) {
      const url = `geo:${stores[0]?.latitude},${stores[0]?.longitude}?q=${stores[0]?.latitude},${stores[0]?.longitude}`;
      if (url) Linking.openURL(url);
    } else {
      Alert.alert("No location provided, Try again later");
    }
  }, []);

  return (
    <View
      style={{
        display: "flex",
        alignItems: "center",
        flexDirection: "row",
        marginTop: 12,
        paddingHorizontal: 16,
        justifyContent: "space-evenly",
      }}
    >
      <Pressable
        onPress={() =>
          router.push("/(authenticated)/(schedule)/select-employee")
        }
        style={{
          alignItems: "center",
        }}
      >
        <View
          style={{
            borderRadius: 50,
            backgroundColor: Colors.gray,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 60,
            height: 60,
          }}
        >
          <CalendarAdd variant="TwoTone" size={22} color={Colors.black} />
        </View>
      </Pressable>

      <Pressable
        onPress={openIg}
        style={{
          alignItems: "center",
        }}
      >
        <View
          style={{
            borderRadius: 50,
            backgroundColor: Colors.gray,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 60,
            height: 60,
          }}
        >
          <Instagram variant="TwoTone" size={22} color={Colors.black} />
        </View>
      </Pressable>

      <Pressable
        onPress={openLocation}
        style={{
          alignItems: "center",
        }}
      >
        <View
          style={{
            borderRadius: 50,
            backgroundColor: Colors.gray,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 60,
            height: 60,
          }}
        >
          <Location variant="TwoTone" size={22} color={Colors.black} />
        </View>
      </Pressable>

      <Pressable
        onPress={() =>
          router.push({
            pathname: "/(authenticated)/shop",
          })
        }
        style={{
          alignItems: "center",
        }}
      >
        <View
          style={{
            borderRadius: 50,
            backgroundColor: Colors.gray,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 60,
            height: 60,
          }}
        >
          <ShoppingCart variant="TwoTone" size={22} color={Colors.black} />
        </View>
      </Pressable>
    </View>
  );
};

export default React.memo(ActionButtons);
