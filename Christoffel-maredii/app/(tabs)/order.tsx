import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Page() {
  const router = useRouter();

  const menu = [
    { id: "1", name: "Salad", price: 50 },
    { id: "2", name: "Steak", price: 120 },
    { id: "3", name: "Cake", price: 70 },
  ];

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const submit = () => {
    if (!name || !phone || !selectedIds.length)
      return Alert.alert("Fill in details & select dishes");
    const orderNumber = "ORD-" + Date.now().toString();
    router.replace({ pathname: "/confirmation", params: { orderNumber } });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Select dishes</Text>
      <FlatList
        data={menu}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => {
          const checked = selectedIds.includes(item.id);
          return (
            <TouchableOpacity
              style={[styles.item, checked && styles.checked]}
              onPress={() => toggleSelect(item.id)}
            >
              <Text style={{ fontWeight: "600" }}>{item.name}</Text>
              <Text>R {item.price}</Text>
            </TouchableOpacity>
          );
        }}
      />

      <Text style={styles.heading}>Your details</Text>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={styles.input}
      />

      <Button title="Finish" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  heading: { fontSize: 16, fontWeight: "700", marginTop: 8, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 6,
    marginBottom: 8,
  },
  item: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 6,
    marginVertical: 6,
  },
  checked: { backgroundColor: "#dff0ea" },
});