import { Picker } from "@react-native-picker/picker";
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
  const [menu, setMenu] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [course, setCourse] = useState("Starter");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    if (!name || !price) return Alert.alert("Please provide name and price");
    const newDish = {
      id: Date.now().toString(),
      name,
      description,
      course,
      price: Number(price),
    };
    setMenu((prev) => [newDish, ...prev]);
    setName("");
    setDescription("");
    setPrice("");
    setCourse("Starter");
  };

  const handleRemove = (id: string) => {
    setMenu((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add a new dish</Text>
      <TextInput
        placeholder="Dish name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={[styles.input, { height: 80 }]}
        multiline
      />

      <Picker
        selectedValue={course}
        onValueChange={(v) => setCourse(v)}
        style={{ marginBottom: 12 }}
      >
        <Picker.Item label="Starter" value="Starter" />
        <Picker.Item label="Main" value="Main" />
        <Picker.Item label="Dessert" value="Dessert" />
      </Picker>

      <TextInput
        placeholder="Price"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        style={styles.input}
      />

      <Button title="Add Dish" onPress={handleAdd} />

      <Text style={[styles.heading, { marginTop: 16 }]}>Current Menu</Text>
      <FlatList
        data={menu}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.name}</Text>
              {item.description ? <Text>{item.description}</Text> : null}
              <Text>Course: {item.course}</Text>
              <Text style={styles.price}>R {item.price}</Text>
            </View>
            <TouchableOpacity
              onPress={() => handleRemove(item.id)}
              style={styles.removeBtn}
            >
              <Text style={{ color: "white" }}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 18, fontWeight: "700", marginVertical: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 6,
    marginBottom: 8,
  },
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginVertical: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  title: { fontSize: 16, fontWeight: "600" },
  price: { marginTop: 6, fontWeight: "600" },
  removeBtn: {
    backgroundColor: "#c0392b",
    padding: 8,
    borderRadius: 6,
  },
});