import { useEffect, useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { getWorkouts, saveWorkouts, todayDate } from "../data/storage";

export default function Fitness() {
  const [workouts, setWorkouts] = useState([]);
  const [workoutType, setWorkoutType] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    loadWorkouts();
  }, []);

  async function loadWorkouts() {
    setWorkouts(await getWorkouts());
  }

  async function addWorkout() {
    if (!workoutType.trim() || !duration.trim()) return;

    const newWorkout = {
      id: Date.now().toString(),
      workoutType,
      duration,
      notes,
      date: todayDate(),
    };

    const updatedWorkouts = [newWorkout, ...workouts];
    setWorkouts(updatedWorkouts);
    await saveWorkouts(updatedWorkouts);

    setWorkoutType("");
    setDuration("");
    setNotes("");
  }

  async function deleteWorkout(id) {
    const updatedWorkouts = workouts.filter((workout) => workout.id !== id);
    setWorkouts(updatedWorkouts);
    await saveWorkouts(updatedWorkouts);
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Fitness Tracker</Text>
      <Text style={styles.subtitle}>Log what you worked out and for how long.</Text>

      <TextInput
        style={styles.input}
        placeholder="Workout type, ex: Legs, Chest, Back"
        placeholderTextColor="#7d8a96"
        value={workoutType}
        onChangeText={setWorkoutType}
      />

      <TextInput
        style={styles.input}
        placeholder="Workout duration in minutes, ex: 45"
        placeholderTextColor="#7d8a96"
        value={duration}
        onChangeText={setDuration}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Notes, ex: Bench press and pushups"
        placeholderTextColor="#7d8a96"
        value={notes}
        onChangeText={setNotes}
      />

      <Pressable style={styles.addButton} onPress={addWorkout}>
        <Text style={styles.addButtonText}>Log Workout</Text>
      </Pressable>

      {workouts.map((workout) => (
        <View key={workout.id} style={styles.card}>
          <Text style={styles.workoutType}>{workout.workoutType}</Text>
          <Text style={styles.detail}>{workout.duration} minutes</Text>
          <Text style={styles.detail}>{workout.date}</Text>
          <Text style={styles.notes}>{workout.notes}</Text>

          <Pressable
            style={styles.deleteButton}
            onPress={() => deleteWorkout(workout.id)}
          >
            <Text style={styles.buttonText}>Delete</Text>
          </Pressable>
        </View>
      ))}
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
    color: "#ff4d4d",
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
    backgroundColor: "#101820",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },
  workoutType: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
  },
  detail: {
    color: "#00c896",
    marginTop: 5,
  },
  notes: {
    color: "#a8b3bd",
    marginTop: 8,
  },
  deleteButton: {
    backgroundColor: "#ff4d4d",
    padding: 10,
    borderRadius: 10,
    marginTop: 12,
    alignSelf: "flex-start",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
});

