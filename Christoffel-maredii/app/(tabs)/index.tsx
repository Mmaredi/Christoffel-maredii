import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Page() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/logo-placeholder.png")}
        style={styles.logo}
      />
      <Text style={styles.title}>Christoffel</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/chef")}
      >
        <Text style={styles.buttonText}>Enter Menu (Chef)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#2b7a78" }]}
        onPress={() => router.push("/guest-menu")}
      >
        <Text style={[styles.buttonText, { color: "white" }]}>
          Guest View Menu
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  logo: { width: 120, height: 120, marginBottom: 16, backgroundColor: "#eee" },
  title: { fontSize: 32, fontWeight: "700", marginBottom: 24 },
  button: {
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#eee",
    width: "80%",
    alignItems: "center",
    marginVertical: 8,
  },
  buttonText: { fontWeight: "600" },
});