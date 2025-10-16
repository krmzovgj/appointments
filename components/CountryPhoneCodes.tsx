import React, { useCallback, useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import Colors from "@/app/constants/Colors";
import ReusableBottomSheet from "./BottomSheet/BottomSheet";
import BottomSheet from "@gorhom/bottom-sheet";
import { TickCircle, SearchNormal, SearchNormal1 } from "iconsax-react-native";
import { FlashList } from "@shopify/flash-list";

// Full list of country codes for Europe and the US
const countryCodes = [
  { code: "+1", name: "United States" },
  { code: "+44", name: "United Kingdom" },
  { code: "+33", name: "France" },
  { code: "+49", name: "Germany" },
  { code: "+39", name: "Italy" },
  { code: "+34", name: "Spain" },
  { code: "+31", name: "Netherlands" },
  { code: "+41", name: "Switzerland" },
  { code: "+32", name: "Belgium" },
  { code: "+351", name: "Portugal" },
  { code: "+46", name: "Sweden" },
  { code: "+47", name: "Norway" },
  { code: "+45", name: "Denmark" },
  { code: "+358", name: "Finland" },
  { code: "+353", name: "Ireland" },
  { code: "+43", name: "Austria" },
  { code: "+48", name: "Poland" },
  { code: "+420", name: "Czech Republic" },
  { code: "+36", name: "Hungary" },
  { code: "+30", name: "Greece" },
  { code: "+372", name: "Estonia" },
  { code: "+371", name: "Latvia" },
  { code: "+370", name: "Lithuania" },
  { code: "+386", name: "Slovenia" },
  { code: "+385", name: "Croatia" },
  { code: "+389", name: "North Macedonia" },
  { code: "+355", name: "Albania" },
  { code: "+381", name: "Serbia" },
  { code: "+382", name: "Montenegro" },
  { code: "+387", name: "Bosnia and Herzegovina" },
  { code: "+373", name: "Moldova" },
  { code: "+40", name: "Romania" },
  { code: "+359", name: "Bulgaria" },
  { code: "+421", name: "Slovakia" },
  { code: "+423", name: "Liechtenstein" },
  { code: "+352", name: "Luxembourg" },
  { code: "+356", name: "Malta" },
  { code: "+354", name: "Iceland" },
  { code: "+376", name: "Andorra" },
  { code: "+378", name: "San Marino" },
  { code: "+379", name: "Vatican City" },
  { code: "+500", name: "Falkland Islands" },
  { code: "+298", name: "Faroe Islands" },
  { code: "+299", name: "Greenland" },
];

type CountryCodeBottomSheetProps = {
  onSelect: (code: string) => void;
  selectedCode: string;
};

const CountryCodeBottomSheet = React.forwardRef<
  BottomSheet,
  CountryCodeBottomSheetProps
>(({ onSelect, selectedCode }, ref) => {
  const [search, setSearch] = useState<string>("");
  const [filteredCodes, setFilteredCodes] = useState(countryCodes);

  // Filter country codes based on search input
  const handleSearch = (text: string) => {
    setSearch(text);
    if (text) {
      const filteredData = countryCodes.filter(
        (item) =>
          item.name.toLowerCase().includes(text.toLowerCase()) ||
          item.code.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredCodes(filteredData);
    } else {
      setFilteredCodes(countryCodes); // Reset to full list if search is empty
    }
  };

  const renderItem = useCallback(
    ({ item }: any) => (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => onSelect(item.code)}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={styles.countryCode}>{item.code}</Text>
          <Text style={styles.countryName}>{item.name}</Text>
        </View>

        {item.code === selectedCode && (
          <TickCircle variant="Bold" size={20} color={Colors.black} />
        )}
      </TouchableOpacity>
    ),
    [onSelect, selectedCode]
  );

  return (
    <ReusableBottomSheet
      ref={ref}
      snapPoints={["75%"]}
      enablePanDownToClose
      backdropPressBehavior="close"
      backgroundStyle={{ backgroundColor: Colors.white }}
      handleIndicatorStyle={{ backgroundColor: Colors.black }}
    >
      <View style={styles.searchContainer}>
        <SearchNormal1
          variant="TwoTone"
          size={20}
          color={Colors.black + "8A"}
        />
        <TextInput
          selectionColor={Colors.black + "9A"}
          style={styles.searchInput}
          placeholder="Search country or code"
          placeholderTextColor={Colors.black + "8A"}
          value={search}
          onChangeText={handleSearch}
        />
      </View>

      <FlashList
        estimatedItemSize={45}
        showsVerticalScrollIndicator={false}
        data={filteredCodes}
        keyExtractor={(item) => item.code}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </ReusableBottomSheet>
  );
});

const styles = StyleSheet.create({
  listContainer: {
    paddingTop: 10,
  },
  itemContainer: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray + "1A",
  },
  countryCode: {
    fontFamily: "medium",
    fontSize: 16,
    color: Colors.black,
    marginRight: 12,
  },
  countryName: {
    fontFamily: "medium",
    fontSize: 16,
    color: Colors.black + "8A",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray + "1A",
  },
  searchInput: {
    flex: 1,
    fontFamily: "medium",
    fontSize: 16,
    color: Colors.black,
    marginLeft: 10,
  },
});

export default React.memo(CountryCodeBottomSheet);
