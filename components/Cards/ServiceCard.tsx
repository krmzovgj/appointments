import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import { Service } from "@/app/data/models";
import { formatDuration } from "@/utils";
import { RecordCircle } from "iconsax-react-native";
import React from "react";
import { Pressable, Text, View } from "react-native";

const ServiceCard = ({item, selectService}: {item: Service, selectService?: () => void}) => {
  return (
    <Pressable
      onLongPress={selectService}
      style={{
        backgroundColor: Colors.gray,
        borderRadius: 28,
        position: "relative",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <View style={{ flex: 1 }}>
        <View
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            padding: 22,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "medium",
                  color: Colors.black,
                  fontSize: 16,
                }}
              >
                {item?.name}
              </Text>
            </View>

            <View
              style={{
                marginTop: 3,
                flexDirection: "row-reverse",
                alignItems: "center",
                columnGap: 8,
              }}
            >
              <Text
                style={{
                  fontFamily: "medium",
                  fontSize: 12,
                  color: Colors.black + "9A",
                }}
              >
                {formatDuration(item?.duration)}
              </Text>

              <RecordCircle variant="Bulk" size={8} color={Colors.black} />

              <View
                style={{
                  alignItems: "center",
                  flexDirection: "row-reverse",
                }}
              >
                <Text
                  style={{
                    fontFamily: "medium",
                    fontSize: 12,
                    color: Colors.black + "9A",
                  }}
                >
                  <Text>{TenantConfig.currency}</Text>{item.cost}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default React.memo(ServiceCard);
