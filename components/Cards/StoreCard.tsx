import Colors from "@/app/constants/Colors";
import { Image } from "expo-image";
import { ArrowRight, Building } from "iconsax-react-native";
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";

const StoreCard = ({ item }: { item: any }) => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Pressable
      style={{ marginHorizontal: 20 }}
      // onPress={routeToStore}
    >
      <View
        style={{
          width: "100%",
          padding: 14,
          borderRadius: 34,
          backgroundColor: Colors.gray,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View
            style={{
              padding: 2,
              borderWidth: 2,
              borderColor: Colors.white,
              borderRadius: 28,
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              height: 120,
            }}
          >
            {item.tenant.logoUrl && isLoading && (
              <View
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                  width: "100%",
                  height: "100%",
                  backgroundColor: Colors.white,
                  borderRadius: 26,
                }}
              >
                <Building variant="Bold" size={32} color={Colors.black} />
              </View>
            )}

            {item?.tenant.logoUrl ? (
              <Image
                cachePolicy={"disk"}
                transition={150}
                contentFit="cover"
                onLoad={() => setIsLoading(false)}
                onError={() => setIsLoading(false)}
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: Colors.white,
                  borderRadius: 26,
                }}
                source={{ uri: item?.tenant.logoUrl }}
              />
            ) : (
              <View
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                  width: "100%",
                  height: "100%",
                  backgroundColor: Colors.white,
                  borderRadius: 26,
                }}
              >
                <Building variant="Bold" size={32} color={Colors.black} />
              </View>
            )}
          </View>
        </View>

        <View
          style={{
            marginTop: 20,
            flexDirection: "row",
            justifyContent: "space-between",
            columnGap: 6,
            alignItems: "center",
          }}
        >
          <View style={{ marginLeft: 12 }}>
            <Text
              style={{
                fontFamily: "medium",
                fontSize: 16,
                color: Colors.black,
              }}
            >
              {item.name}
            </Text>

            <View
              style={{
                marginTop: 4,
                flexDirection: "row",
                alignItems: "center",
                columnGap: 7,
              }}
            >
              <View
                style={{
                  backgroundColor: Colors.white,
                  justifyContent: "center",
                  alignSelf: "flex-start",
                  alignItems: "center",
                  paddingVertical: 5,
                  paddingHorizontal: 6,
                  borderRadius: 6,
                }}
              >
                <Text
                  style={{
                    fontFamily: "semiBold",
                    color: Colors.black + "9A",
                    textTransform: "uppercase",
                    fontSize: 10,
                  }}
                >
                  {item.type?.labelSingular}
                </Text>
              </View>

              <Text style={{ fontFamily: "bold", color: Colors.black + "9A" }}>
                ∙
              </Text>

              <View
                style={{
                  backgroundColor: Colors.primary + "1A",
                  justifyContent: "center",
                  alignSelf: "flex-start",
                  alignItems: "center",
                  paddingVertical: 5,
                  paddingHorizontal: 6,
                  borderRadius: 6,
                }}
              >
                <Text
                  style={{
                    fontFamily: "semiBold",
                    color: Colors.primary,
                    textTransform: "uppercase",
                    fontSize: 10,
                  }}
                >
                  ОТВОРЕНО
                </Text>
              </View>
            </View>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Pressable
              // onPress={routeToStore}
              style={{
                padding: 18,
                alignSelf: "flex-end",
                borderRadius: 50,
                backgroundColor: Colors.primary + "1A",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <View style={{ transform: "rotate(-45deg)" }}>
                <ArrowRight
                  variant="TwoTone"
                  size={18}
                  color={Colors.primary}
                />
              </View>
            </Pressable>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default React.memo(StoreCard);
