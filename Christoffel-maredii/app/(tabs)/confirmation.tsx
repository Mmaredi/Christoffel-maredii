import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Page() {
  const { orderNumber } = useLocalSearchParams<{ orderNumber: string }>();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thank you!</Text>
      <Text style={styles.big}>Order number</Text>
      <Text style={styles.order}>{orderNumber}</Text>

      <View style={{ marginTop: 24 }}>
        <Button title="Back to Home" onPress={() => router.push("/")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 26, fontWeight: "700" },
  big: { marginTop: 12, fontSize: 18 },
  order: { fontSize: 20, fontWeight: "700", marginTop: 8 },
});