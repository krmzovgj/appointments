import { useAuth } from "@/app/AuthContext";
import Colors from "@/app/constants/Colors";
import { PersonRole, Product } from "@/app/data/models";
import useShop from "@/app/hooks/useShop";
import CircleButton from "@/components/Buttons/CircleButton";
import ProductCard from "@/components/Cards/ProductCard";
import { Add, EmojiNormal } from "iconsax-react-native";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

const MemoizedProductCard = React.memo(ProductCard);

interface ProductListProps {
  products: Product[];
  loading: boolean;
  refreshing: boolean;
  onRefresh: () => void;
  onSelectProduct: (product: Product) => void;
  onPickImage: (item: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({
  products,
  loading,
  refreshing,
  onRefresh,
  onSelectProduct,
  onPickImage,
}) => {
  const { newProduct } = useShop();
  const { person } = useAuth()

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <EmojiNormal variant="Bulk" size={64} color={Colors.black} />
      <View style={styles.emptyTextContainer}>
        <Text style={styles.emptyText}>We currently have no products,</Text>
        <Text style={styles.emptyText}>{person?.role === PersonRole.MANAGER ? "Let's add some" : "come back later"}</Text>
      </View>

      <CircleButton  color={Colors.black} onPress={newProduct}>
        <Add variant="Linear" size={24} color={Colors.white} />
      </CircleButton>
    </View>
  );

  const renderProductItem = ({ item }: { item: Product }) => (
    <MemoizedProductCard
      pickImage={() => onPickImage(item)}
      onLongPress={() => onSelectProduct(item)}
      item={item}
    />
  );

  const keyExtractor = (item: Product) => item.id.toString();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color={Colors.black} />
      </View>
    );
  }

  if (products.length === 0) {
    return renderEmptyList();
  }

  return (
    <FlatList
      extraData={products}
      contentContainerStyle={styles.listContent}
      numColumns={2}
      columnWrapperStyle={styles.columnWrapper}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={Colors.black}
        />
      }
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      data={products}
      renderItem={renderProductItem}
      keyExtractor={keyExtractor}
      showsVerticalScrollIndicator={false}
      initialNumToRender={10}
      maxToRenderPerBatch={10}
      windowSize={5}
    />
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyTextContainer: {
    marginBottom: 10,
    alignItems: "center",
    marginTop: 10,
  },
  emptyText: {
    fontFamily: "medium",
    fontSize: 14,
    textAlign: "center",
    color: Colors.black,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    marginTop: 10,
  },
  columnWrapper: { gap: 14 },
  separator: { height: 14 },
});

export default ProductList;
