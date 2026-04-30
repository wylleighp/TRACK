import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import StatCard from "../components/StatCard";
import { getHabits, getWorkouts, todayDate } from "../data/storage";


export default function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [workouts, setWorkouts] = useState([]);

  useFocusEffect(
  useCallback(() => {
    async function loadData() {
      setHabits(await getHabits());
      setWorkouts(await getWorkouts());
    }

    loadData();
  }, [])
);

  const today = todayDate();

  const completedToday = habits.reduce((total, habit) => {
    const completions = habit.completions || habit.completedDates || [];

    const todayCompletions = completions.filter((completion) => {
        const date = typeof completion === "string" ? completion : completion.date;
        return date === today;
    });

        return total + todayCompletions.length;
    }, 0);

  const workoutsToday = workouts.filter((workout) => workout.date === today);

  const workoutMinutesToday = workoutsToday.reduce(
    (total, workout) => total + Number(workout.duration),
    0
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>TRACK</Text>
      <Text style={styles.subtitle}>Helping you win everyday.</Text>

      <View style={styles.statsRow}>
        <StatCard title="Habits Done Today" value={completedToday} />
        <StatCard title="Workout Minutes" value={workoutMinutesToday} />
        <StatCard title="Total Habits" value={habits.length} />
        <StatCard title="Total Workouts" value={workouts.length} />
      </View>

      <View style={styles.tipBox}>
        <Text style={styles.tipTitle}>Today’s Focus</Text>
        <Text style={styles.tipText}>
          Try to complete a workout or a complete and log a habit!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#dcdcdc",
    padding: 20,
  },
  logo: {
    color: "#cd3939",
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: 2,
    marginTop: 20,
  },
  subtitle: {
    color: "#1e2737",
    fontSize: 14,
    marginBottom: 25,
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  tipBox: {
    backgroundColor: "#3f90e0",
    padding: 20,
    borderRadius: 20,
    marginTop: 15,
  },
  tipTitle: {
    color: "#1e2737",
    fontSize: 20,
    fontWeight: "bold",
  },
  tipText: {
    color: "#000000",
    marginTop: 10,
    lineHeight: 22,
  },
});

