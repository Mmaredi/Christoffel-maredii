import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Page() {
  const [menu] = useState([
    { id: "1", name: "Salad", course: "Starter", price: 50 },
    { id: "2", name: "Steak", course: "Main", price: 120 },
    { id: "3", name: "Cake", course: "Dessert", price: 70 },
  ]);

  const [selectedCourse, setSelectedCourse] = useState("All");
  const router = useRouter();

  const filtered = useMemo(() => {
    if (selectedCourse === "All") return menu;
    return menu.filter((m) => m.course === selectedCourse);
  }, [menu, selectedCourse]);

  const averagePrice = useMemo(() => {
    if (!filtered.length) return 0;
    const sum = filtered.reduce((s, i) => s + i.price, 0);
    return (sum / filtered.length).toFixed(2);
  }, [filtered]);

  const courses = ["All", "Starter", "Main", "Dessert"];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Filter by Course</Text>
      <View style={styles.row}>
        {courses.map((c) => (
          <TouchableOpacity
            key={c}
            onPress={() => setSelectedCourse(c)}
            style={[styles.filterBtn, selectedCourse === c && styles.activeBtn]}
          >
            <Text style={selectedCourse === c ? { color: "white" } : {}}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={{ marginVertical: 8 }}>Average price: R {averagePrice}</Text>

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.name}</Text>
            <Text>Course: {item.course}</Text>
            <Text>R {item.price}</Text>
          </View>
        )}
      />

      <Button title="Place Order" onPress={() => router.push("/order")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  heading: { fontSize: 16, fontWeight: "700" },
  row: { flexDirection: "row", justifyContent: "space-around", marginVertical: 10 },
  filterBtn: { padding: 8, borderWidth: 1, borderColor: "#888", borderRadius: 6 },
  activeBtn: { backgroundColor: "#2b7a78", borderColor: "#2b7a78" },
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginVertical: 6,
  },
  title: { fontWeight: "700" },
});