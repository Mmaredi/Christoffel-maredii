import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const courses = ["All", "Starter", "Main", "Dessert"];

export default function CourseSelector({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (course: string) => void;
}) {
  return (
    <View style={styles.row}>
      {courses.map((c) => (
        <TouchableOpacity
          key={c}
          onPress={() => onSelect(c)}
          style={[styles.btn, selected === c && styles.active]}
        >
          <Text style={selected === c ? { color: "white" } : {}}>{c}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-around", marginVertical: 10 },
  btn: { padding: 8, borderWidth: 1, borderColor: "#888", borderRadius: 6 },
  active: { backgroundColor: "#2b7a78", borderColor: "#2b7a78" },
});