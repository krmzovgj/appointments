import Colors from "@/app/constants/Colors";
import useShop from "@/app/hooks/useShop";
import ReusableBottomSheet from "@/components/BottomSheet/BottomSheet";
import FilterSection from "@/components/Screens/Shop/FilterBar";
import ImageAttachmentSheet from "@/components/Screens/Shop/ImageAttachment";
import ProductList from "@/components/Screens/Shop/ProductList";
import ProductSettingsSheet from "@/components/Screens/Shop/ProductSettings";
import { Portal } from "@gorhom/portal";
import React from "react";
import { Platform, SafeAreaView, StyleSheet, View } from "react-native";

const Page: React.FC = () => {
  const {
    settingsSheet,
    imageBottomSheet,
    refreshing,
    loading,
    filter,
    setFilter,
    selectedProduct,
    products,
    image,
    uploading,
    selectProductImage,
    handleRefresh,
    selectProduct,
    pickImage,
    uploadImage,
    editProduct,
    deleteProduct,
  } = useShop();

  return (
    <SafeAreaView style={styles.container}>
      {!loading && (
        <View style={{ paddingVertical: 10 }}>
          <FilterSection filter={filter} setFilter={setFilter} />
        </View>
      )}

      <ProductList
        products={products}
        loading={loading}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        onSelectProduct={selectProduct}
        onPickImage={pickImage}
      />

      <Portal>
        <ReusableBottomSheet
          backdropPressBehavior="close"
          ref={imageBottomSheet}
          snapPoints={["50%"]}
        >
          <ImageAttachmentSheet
            image={image}
            uploading={uploading}
            onClose={() => imageBottomSheet.current?.close()}
            onUpload={() => uploadImage(selectProductImage.id)}
            productName={selectProductImage.name}
          />
        </ReusableBottomSheet>

        <ReusableBottomSheet
          detached={true}
          customPadding={0}
          backdropPressBehavior="close"
          snapPoints={[Platform.OS === "android" ? "25%" : "31%"]}
          ref={settingsSheet}
        >
          <ProductSettingsSheet
            productName={selectedProduct.name}
            onEdit={editProduct}
            onDelete={deleteProduct}
          />
        </ReusableBottomSheet>
      </Portal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
});

export default React.memo(Page);
