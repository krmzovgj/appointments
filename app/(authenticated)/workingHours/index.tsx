import { useAuth } from '@/app/AuthContext';
import Colors from '@/app/constants/Colors';
import TenantConfig from '@/app/constants/TenantConfig';
import Urls from '@/app/constants/Urls';
import PrimaryButton from '@/components/Buttons/PrimaryButton';
import { AddCustomDayButton } from '@/components/Screens/WorkingHours/AddCustomDayButton';
import { CustomDaysSection } from '@/components/Screens/WorkingHours/CustomDays';
import { DefaultHoursSection } from '@/components/Screens/WorkingHours/DefaultHours';
import { WeekSelectorBottomSheet } from '@/components/Screens/WorkingHours/WeekSelector';
import { handleBack } from '@/utils';
import { Stack, router, useFocusEffect } from 'expo-router';
import { Add, ArrowLeft } from 'iconsax-react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  Platform,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

type Schedule = {
  day: string;
  isWorkingDay: boolean;
  openingHour: string | any;
  closingHour: string | any;
};

const Page = () => {
  const weekRef = useRef<any>(null);
  const [isChanged, setIsChanged] = useState(false);
  const { authData, currentEmployee } = useAuth();
  const [weekSchedule, setWeekSchedule] = useState<Schedule[]>([]);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  const defaultDay = weekSchedule.find((item) => item.day === 'DEFAULT');
  const customDays = weekSchedule.filter((item) => item.day !== 'DEFAULT');

  const week = [
    { day: 'MONDAY' },
    { day: 'TUESDAY' },
    { day: 'WEDNESDAY' },
    { day: 'THURSDAY' },
    { day: 'FRIDAY' },
    { day: 'SATURDAY' },
    { day: 'SUNDAY' },
  ].map((weekDay) => ({
    ...weekDay,
    disabled: weekSchedule.some((scheduleDay) => scheduleDay.day === weekDay.day),
  }));

  useEffect(() => {
    if (!defaultDay) {
      setIsChanged(true);
      return;
    }
    setIsChanged(
      startTime !== defaultDay.openingHour?.slice(0, 5) ||
      endTime !== defaultDay.closingHour?.slice(0, 5)
    );
  }, [startTime, endTime, weekSchedule]);

  const formatTimeInput = (value: string, setTime: (val: string) => void) => {
    value = value.replace(/[^0-9]/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) value = `${value.slice(0, 2)}:${value.slice(2)}`;
    setTime(value);
  };

  useEffect(() => {
    if (weekSchedule.length !== 0 && defaultDay) {
      setStartTime(defaultDay.openingHour?.slice(0, 5));
      setEndTime(defaultDay.closingHour?.slice(0, 5));
    }
  }, [weekSchedule]);

  const getWeekSchedule = async () => {
    try {
      const response = await fetch(
        `${Urls.backend}/tenant/${currentEmployee?.store.tenant.id}/schedule`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authData?.accessToken}`,
            'TENANT-ID': TenantConfig.tenantId,
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setWeekSchedule(data);
      }
    } catch (error) {}
  };

  const addWeekSchedule = async () => {
    setLoading(true);
    try {
      const requestBody = generateRequest();
      const response = await fetch(
        `${Urls.backend}/tenant/${currentEmployee?.store.tenant.id}/schedule`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authData?.accessToken}`,
            'TENANT-ID': TenantConfig.tenantId,
          },
          body: JSON.stringify(requestBody),
        }
      );
      if (response.ok) {
        setSelectedDays([]);
        getWeekSchedule();
      }
    } catch (error) {
    } finally {
      router.back();
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getWeekSchedule();
    }, [])
  );

  const generateRequest = () => {
    const request = [];
    if (startTime && endTime) {
      request.push({
        day: 'DEFAULT',
        openingHour: startTime,
        closingHour: endTime,
        isWorkingDay: true,
      });
    }
    return request;
  };

  const newDay = (item: any) => {
    router.push({
      pathname: '/workingHours/newDay',
      params: { day: item?.day },
    } as any);
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.gray }}>
      <Stack.Screen
        options={{
          title: 'Working Hours',
          headerStyle: { backgroundColor: Colors.white },
          headerTitleStyle: { color: Colors.black, fontFamily: 'medium' },
          headerLeft: () => (
            <TouchableOpacity onPress={handleBack}>
              <ArrowLeft variant="Linear" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        style={{ padding: 16, backgroundColor: Colors.white }}
      >
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
          <View style={{ flex: 1 }}>
            <View style={{ justifyContent: 'space-between', flex: 1 }}>
              <View>
                <DefaultHoursSection
                  startTime={startTime}
                  endTime={endTime}
                  setstartTime={setStartTime}
                  setendTime={setEndTime}
                  formatTimeInput={formatTimeInput}
                />
                <CustomDaysSection customDays={customDays} />
                <View style={{ rowGap: 10, marginTop: 10 }}>
                  <AddCustomDayButton onPress={() => weekRef.current?.expand()} />
                </View>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>

      <View
        style={{
          paddingHorizontal: 16,
          backgroundColor: Colors.white,
          paddingBottom: Platform.OS === 'android' ? 20 : 0,
        }}
      >
        <PrimaryButton
          disabled={!isChanged}
          icon={<Add variant="Linear" size={20} color={Colors.primary} />}
          label={weekSchedule.length === 0 ? 'Add' : 'Save'}
          onPress={addWeekSchedule}
          loading={loading}
        />
      </View>

      <WeekSelectorBottomSheet weekRef={weekRef} week={week} newDay={newDay} />
      <SafeAreaView style={{ backgroundColor: Colors.white }} />
    </View>
  );
};

export default React.memo(Page);