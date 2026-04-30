import { useEffect, useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { getHabits, saveHabits } from "../data/storage";

export default function Habits() {
  const [habits, setHabits] = useState([]);
  const [habitName, setHabitName] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    loadHabits();
  }, []);

  async function loadHabits() {
    setHabits(await getHabits());
  }

  async function addHabit() {
    if (!habitName.trim() || !category.trim()) return;

    const newHabit = {
      id: Date.now().toString(),
      name: habitName,
      category: category,
      completions: [],
    };

    const updatedHabits = [...habits, newHabit];
    setHabits(updatedHabits);
    await saveHabits(updatedHabits);

    setHabitName("");
    setCategory("");
  }

  async function completeHabit(id) {
    const completionRecord = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updatedHabits = habits.map((habit) => {
      if (habit.id === id) {
        const oldCompletions = habit.completions || habit.completedDates || [];

        return {
          ...habit,
          completions: [...oldCompletions, completionRecord],
          completedDates: undefined,
        };
      }

      return habit;
    });

    setHabits(updatedHabits);
    await saveHabits(updatedHabits);
  }

  async function deleteHabit(id) {
    const updatedHabits = habits.filter((habit) => habit.id !== id);
    setHabits(updatedHabits);
    await saveHabits(updatedHabits);
  }

  function getCompletions(habit) {
    return habit.completions || habit.completedDates || [];
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Habit Tracker</Text>
      <Text style={styles.subtitle}></Text>

      <TextInput
        style={styles.input}
        placeholder="Habit name, ex: Go to the Dahlonega Square"
        placeholderTextColor="#7d8a96"
        value={habitName}
        onChangeText={setHabitName}
      />

      <TextInput
        style={styles.input}
        placeholder="Category, ex: Health"
        placeholderTextColor="#7d8a96"
        value={category}
        onChangeText={setCategory}
      />

      <Pressable style={styles.addButton} onPress={addHabit}>
        <Text style={styles.addButtonText}>Add Habit</Text>
      </Pressable>

      {habits.map((habit) => {
        const completions = getCompletions(habit);

        return (
          <View key={habit.id} style={styles.card}>
            <Text style={styles.habitName}>{habit.name}</Text>
            <Text style={styles.category}>{habit.category}</Text>

            <Text style={styles.streak}>
              Total completions: {completions.length}
            </Text>

            <View style={styles.buttons}>
              <Pressable
                style={styles.completeButton}
                onPress={() => completeHabit(habit.id)}
              >
                <Text style={styles.buttonText}>Complete +1</Text>
              </Pressable>

              <Pressable
                style={styles.deleteButton}
                onPress={() => deleteHabit(habit.id)}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </Pressable>
            </View>

            <View style={styles.historyBox}>
              <Text style={styles.historyTitle}>Completion Record</Text>

              {completions.length === 0 ? (
                <Text style={styles.empty}>No completions yet.</Text>
              ) : (
                completions
                  .slice()
                  .reverse()
                  .map((completion, index) => {
                    const date =
                      typeof completion === "string"
                        ? completion
                        : completion.date;

                    const time =
                      typeof completion === "string"
                        ? "Previous record"
                        : completion.time;

                    return (
                      <Text key={index} style={styles.historyItem}>
                        • {date} at {time}
                      </Text>
                    );
                  })
              )}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#dcdcdc",
    flex: 1,
    padding: 20,
  },
  title: {
    color: "#cd3939",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 20,
  },
  subtitle: {
    color: "#1e2737",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#182430",
    color: "#ffffff",
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: "#3f90e0",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  addButtonText: {
    color: "#001b14",
    fontWeight: "bold",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#1e2737",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },
  habitName: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
  },
  category: {
    color: "#00c896",
    marginTop: 4,
  },
  streak: {
    color: "#a8b3bd",
    marginTop: 6,
  },
  buttons: {
    flexDirection: "row",
    marginTop: 15,
    gap: 10,
  },
  completeButton: {
    backgroundColor: "#00c896",
    padding: 10,
    borderRadius: 10,
  },
  deleteButton: {
    backgroundColor: "#ff4d4d",
    padding: 10,
    borderRadius: 10,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  historyBox: {
    backgroundColor: "#182430",
    marginTop: 15,
    padding: 12,
    borderRadius: 12,
  },
  historyTitle: {
    color: "#ffffff",
    fontWeight: "bold",
    marginBottom: 8,
  },
  historyItem: {
    color: "#d6d6d6",
    marginBottom: 5,
  },
  empty: {
    color: "#7d8a96",
  },
});
