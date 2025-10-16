// components/Appointment/AppointmentCountdown.tsx
import React, { useEffect, useState } from "react";
import { View, Text, Platform, ActivityIndicator } from "react-native";
import { Timer } from "iconsax-react-native";
import Colors from "@/app/constants/Colors";
import { Appointment } from "@/app/data/models";
import styles from "./style";

interface AppointmentCountdownProps {
  appointment: Appointment | null;
}

const AppointmentCountdown: React.FC<AppointmentCountdownProps> = ({ appointment }) => {
  const [countdown, setCountdown] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!appointment?.date || !appointment?.startTime) return;

    const countdownDate = new Date(`${appointment.date}T${appointment.startTime}:00`).getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = countdownDate - now;

      if (distance <= 0) {
        clearInterval(interval);
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setLoading(false);
        return;
      }

      const totalHours = Math.floor(distance / (1000 * 60 * 60));
      const days = Math.floor(totalHours / 24);
      const hours = totalHours % 24;
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds });
      setLoading(false);
    }, 1000);

    return () => clearInterval(interval);
  }, [appointment?.date, appointment?.startTime]);

  return (
    <View style={{ marginBottom: Platform.OS === "android" ? 20 : 0 }}>
      <View style={{ marginTop: 12, display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
        <Timer color={Colors.black} variant="Bulk" size={20} />
        <Text style={{ fontFamily: "medium", marginLeft: 4, color: Colors.black + "8A" }}>
          Time remaining until the start
        </Text>
      </View>
      <View style={{ padding: 18, display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", backgroundColor: Colors.gray, borderRadius: 50, marginTop: 12 }}>
        {loading ? (
          <View style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
            <ActivityIndicator color={Colors.black} size={"small"} />
            <Text style={{ fontFamily: "medium", fontSize: 12, marginLeft: 8, color: Colors.black + "8A" }}>
              Calculating time...
            </Text>
          </View>
        ) : countdown.days === 0 && countdown.hours === 0 && countdown.minutes === 0 && countdown.seconds === 0 ? (
          <Text style={{ fontFamily: "medium", fontSize: 12, color: Colors.black + "8A" }}>
            The appointment has started or has passed.
          </Text>
        ) : (
          <View style={{ columnGap: 12, display: "flex", flexDirection: "row", alignItems: "center" }}>
            <View style={{ display: "flex", alignItems: "center" }}>
              <Text style={styles.countdownValue}>
                {countdown.days}<Text style={styles.countdownLabel}>day</Text>
              </Text>
            </View>
            <Text style={styles.countdownSeparator}>:</Text>
            <View style={{ display: "flex", alignItems: "center" }}>
              <Text style={styles.countdownValue}>
                {countdown.hours}<Text style={styles.countdownLabel}>hrs</Text>
              </Text>
            </View>
            <Text style={styles.countdownSeparator}>:</Text>
            <View>
              <Text style={styles.countdownValue}>
                {countdown.minutes}<Text style={styles.countdownLabel}>min</Text>
              </Text>
            </View>
            <Text style={styles.countdownSeparator}>:</Text>
            <View>
              <Text style={styles.countdownValue}>
                {countdown.seconds}<Text style={styles.countdownLabel}>sec</Text>
              </Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

export default React.memo(AppointmentCountdown);