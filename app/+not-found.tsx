import { Link, Stack } from "expo-router";
import { StyleSheet } from "react-native";

import { Text, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Problem occurred.</Text>
      <Text style={{ fontFamily: "medium", marginTop: 6, textAlign: "center" }}>
        This issue is temporary, {"\n"} we are working to resolve it as soon as
        possible.
      </Text>

      <Link href="/(authenticated)/(tabs)/home" style={styles.link}>
        <Text style={styles.linkText}>Go back</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  title: {
    fontFamily: "medium",
    fontSize: 20,
    fontWeight: "bold",
  },
  link: {
    fontFamily: "medium",
    marginTop: 15,
    paddingVertical: 15,
  },
  linkText: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#2e78b7",
  },
});
