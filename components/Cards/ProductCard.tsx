import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import TenantConfig from "@/app/constants/TenantConfig";
import { PersonRole, Product } from "@/app/data/models";
import { Image } from "expo-image";
import {
  DocumentUpload,
  Image as ImageIcon,
  MinusCirlce,
  TickCircle,
} from "iconsax-react-native";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// Predefined static styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 190,
    borderRadius: 28,
  },
  placeholder: {
    width: "100%",
    height: 190,
    borderRadius: 28,
    backgroundColor: Colors.gray,
    justifyContent: "center",
    alignItems: "center",
  },
  uploadButton: {
    position: "absolute",
    right: -4,
    bottom: -4,
    width: 40,
    height: 40,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.white,
  },
  statusIcon: {
    position: "absolute",
    top: 12,
    right: 12,
    paddingHorizontal: 6,

    paddingVertical: 6,
    flexDirection: "row", 
    columnGap: 3,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.white,
  },
  textContainer: {
    marginLeft: 4,
    marginTop: 6,
  },
  nameText: {
    fontFamily: "medium",
    fontSize: 16,
    color: Colors.black,
  },
  priceText: {
    fontFamily: "medium",
    color: Colors.black,
  },
  priceSymbol: {
    color: Colors.black + "9A",
  },
});

const FALLBACK_BLURHASH = "L5H2EC=PM+yV0g-mq.a4%j%Ofxu";

const ProductCard: React.FC<{
  item: Product;
  onLongPress?: () => void;
  pickImage?: () => void;
}> = React.memo(({ item, onLongPress, pickImage }) => {
  const { person } = useAuth();

  return (
    <Pressable
      onLongPress={
        person?.role === PersonRole.MANAGER ? onLongPress : undefined
      }
      style={styles.container}
    >
      <View style={styles.imageWrapper}>
        {item.imageUrl ? (
          <Image
            contentFit="cover"
            cachePolicy="memory-disk"
            source={{ uri: item.imageUrl, width: 300, height: 190 }}
            style={styles.image}
            transition={150}
            recyclingKey={item.id}
            placeholder={{ FALLBACK_BLURHASH }}
          />
        ) : (
          <View style={styles.placeholder}>
            <ImageIcon variant="Bulk" size={24} color={Colors.black} />
          </View>
        )}

        {person?.role === PersonRole.MANAGER && (
          <Pressable onPress={pickImage} style={styles.uploadButton}>
            <DocumentUpload variant="Bulk" size={18} color={Colors.black} />
          </Pressable>
        )}

        <View style={styles.statusIcon}>
          {item?.quantity > 0 ? (
            <TickCircle variant="Bulk" size={13} color={Colors.approved} />
          ) : (
            <MinusCirlce variant="Bulk" size={13} color={Colors.cancel} />
          )}

          <Text style={{fontSize: 12, fontFamily: "medium", color: item.quantity > 0 ? Colors.approved : Colors.cancel }}>{item?.quantity > 0 ? "Available" : "Unavailable"}</Text>
        </View>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.nameText}>{item.name}</Text>
        <Text style={styles.priceText}>
          <Text style={styles.priceSymbol}>{TenantConfig.currency}</Text>
          {item.price}
        </Text>
      </View>
    </Pressable>
  );
});

// Add displayName for debugging
ProductCard.displayName = "ProductCard";

export default ProductCard;
