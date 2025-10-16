import Colors from '@/app/constants/Colors';
import TimeSlotCard from '@/components/Cards/TimeSlot';
import React from 'react';
import { FlatList, View } from 'react-native';

export const TimeSlotsList = ({ timeSlots, selectedTime, viewableItems, selectTime }: any) => (
  <View>
    <FlatList
      onViewableItemsChanged={({ viewableItems: vItems }) => {
        viewableItems.value = vItems;
      }}
      data={timeSlots}
      style={{
        backgroundColor: Colors.white,
        paddingHorizontal: 16,
        marginTop: 32,
      }}
      ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      keyExtractor={(item, index) => `${item}-${index}`}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <TimeSlotCard
          selectedTime={selectedTime}
          viewableItems={viewableItems}
          selectTime={() => selectTime(item)}
          item={item}
        />
      )}
    />
  </View>
);