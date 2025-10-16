import React from "react";
import { FlatList, View } from "react-native";
import { Service } from "@/app/data/models";
import ServiceCard from "@/components/Cards/ServiceCard";
import { FlashList } from "@shopify/flash-list";

interface ServiceListProps {
  services: Service[];
  onSelectService: (service: Service) => void;
}

export const ServiceList = ({
  services,
  onSelectService,
}: ServiceListProps) => (
  <FlashList
    estimatedItemSize={91}
    data={services}
    keyExtractor={(item) => item?.id.toString()}
    ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
    renderItem={({ item }) => (
      <ServiceCard item={item} selectService={() => onSelectService(item)} />
    )}
  />
);
