import { StyleSheet, Text, View } from "react-native";

export default function StatCard({ title, value }) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1e2737",
    padding: 18,
    borderRadius: 18,
    width: "48%",
    marginBottom: 12,
  },
  value: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "bold",
  },
  title: {
    color: "#ffffff",
    marginTop: 6,
    fontSize: 14,
  },
});