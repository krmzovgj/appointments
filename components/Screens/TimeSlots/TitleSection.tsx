import React from 'react';
import { View, Text } from 'react-native';
import globlaStyle from '@/globlaStyle';

export const TitleSection = React.memo(() => (
  <View style={{ marginTop: 50 }}>
    <Text style={globlaStyle.scheduleScreenTitle}>Choose Time</Text>
    <Text style={globlaStyle.scheduleScreenSubTitle}>
      Choose time for your appointment {"\n"}from the available options
    </Text>
  </View>
));