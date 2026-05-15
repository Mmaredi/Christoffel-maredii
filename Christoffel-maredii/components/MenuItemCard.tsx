import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  item: any;
  onSelect?: (item: any) => void;
  onRemove?: (id: string) => void;
  showRemove?: boolean;
}

export default function MenuItemCard({ item, onSelect, onRemove, showRemove }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onSelect?.(item)}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.name}</Text>
        <Text>{item.description}</Text>
        <Text style={styles.price}>R {Number(item.price).toFixed(2)}</Text>
      </View>
      {showRemove && (
        <TouchableOpacity
          onPress={() => onRemove?.(item.id)}
          style={styles.removeBtn}
        >
          <Text style={{ color: "white" }}>Remove</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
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