import React from 'react';
import { View, Text, Pressable } from 'react-native';
import Colors from '@/app/constants/Colors';
import { TimerPause, RecordCircle } from 'iconsax-react-native';
import { formatDateWithMonth } from '@/components/Cards/AppointmentCard';
import { Absence } from '@/app/data/models';

interface AbsenceCardProps {
  item: Absence;
  onLongPress: (item: Absence) => void;
}

export const AbsenceCard: React.FC<AbsenceCardProps> = React.memo(({ item, onLongPress }) => (
  <Pressable onLongPress={() => onLongPress(item)}>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', columnGap: 18 }}>
        <View style={{
          width: 40,
          height: 40,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 50,
          backgroundColor: Colors.white,
        }}>
          <TimerPause variant="Bulk" size={18} color={Colors.black} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: 'medium', color: Colors.black }}>
            {item.reason || '--/--'}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, columnGap: 4 }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 4,
              paddingHorizontal: 8,
              borderRadius: 6,
              backgroundColor: Colors.white,
            }}>
              <Text style={{ fontFamily: 'medium', color: Colors.black, fontSize: 12 }}>
                {formatDateWithMonth(item.startDate)} - {formatDateWithMonth(item.endDate)}
              </Text>
            </View>
            <RecordCircle variant="Bulk" size={8} color={Colors.black} />
            <Text style={{
              paddingVertical: 4,
              paddingHorizontal: 8,
              borderRadius: 6,
              backgroundColor: Colors.white,
              fontSize: 12,
              fontFamily: 'medium',
              color: Colors.black,
            }}>
              {item.absenceType === 'COLLECTIVE' ? 'Collective' : 'Individual'}
            </Text>
          </View>
        </View>
      </View>
    </View>
  </Pressable>
));