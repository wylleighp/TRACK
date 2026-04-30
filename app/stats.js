import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { BarChart } from "react-native-chart-kit";
import StatCard from "../components/StatCard";
import { getHabits, getWorkouts } from "../data/storage";

export default function Stats() {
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

  const totalHabitCompletions = habits.reduce((total, habit) => {
    const completions = habit.completions || habit.completedDates || [];
    return total + completions.length;
  }, 0);

  const totalWorkoutMinutes = workouts.reduce(
    (total, workout) => total + Number(workout.duration),
    0
  );

  const averageWorkout =
    workouts.length > 0 ? Math.round(totalWorkoutMinutes / workouts.length) : 0;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Stats</Text>
      <Text style={styles.subtitle}>Track your progress over time.</Text>

      <View style={styles.statsRow}>
        <StatCard title="Habit Completions" value={totalHabitCompletions} />
        <StatCard title="Workout Minutes" value={totalWorkoutMinutes} />
        <StatCard title="Total Habits" value={habits.length} />
        <StatCard title="Avg Workout" value={averageWorkout} />
      </View>

      <View style={styles.chartBox}>
        <Text style={styles.chartTitle}>Progress Overview</Text>

        <BarChart
          data={{
            labels: ["Habits", "Workouts"],
            datasets: [
              {
                data: [totalHabitCompletions, workouts.length],
              },
            ],
          }}
          width={Dimensions.get("window").width - 60}
          height={220}
          fromZero
          chartConfig={{
            backgroundGradientFrom: "#101820",
            backgroundGradientTo: "#101820",
            decimalPlaces: 0,
            color: () => "#3f90e0",
            labelColor: () => "#ffffff",
          }}
          style={{
            borderRadius: 16,
            marginTop: 15,
          }}
        />
      </View>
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
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  chartBox: {
    backgroundColor: "#101820",
    padding: 15,
    borderRadius: 18,
    marginTop: 15,
  },
  chartTitle: {
    color: "#cd3939",
    fontSize: 20,
    fontWeight: "bold",
  },
});
