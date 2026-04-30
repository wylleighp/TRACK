import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Calendar } from "react-native-calendars";
import { getHabits, getWorkouts, todayDate } from "../data/storage";
export default function CalendarScreen() {
  const [habits, setHabits] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [selectedDate, setSelectedDate] = useState(todayDate());

  useFocusEffect(
    useCallback(() => {
    async function loadData() {
      setHabits(await getHabits());
      setWorkouts(await getWorkouts());
    }

    loadData();
  }, [])
  );

  const markedDates = {};

  habits.forEach((habit) => {
  const completions = habit.completions || habit.completedDates || [];

  completions.forEach((completion) => {
    const date =
      typeof completion === "string" ? completion : completion.date;

    markedDates[date] = {
      marked: true,
      dotColor: "#3072b4",
    };
  });
});

  workouts.forEach((workout) => {
    markedDates[workout.date] = {
      marked: true,
      dotColor: "#245cff",
    };
  });

  markedDates[selectedDate] = {
    ...markedDates[selectedDate],
    selected: true,
    selectedColor: "#3f90e0",
  };

  const habitsForDate = habits.filter((habit) => {
  const completions = habit.completions || habit.completedDates || [];

  return completions.some((completion) => {
    const date =
      typeof completion === "string" ? completion : completion.date;

    return date === selectedDate;
  });
});

  const workoutsForDate = workouts.filter(
    (workout) => workout.date === selectedDate
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Calendar</Text>
      <Text style={styles.subtitle}>View your habits and workouts by date.</Text>

      <Calendar
        markedDates={markedDates}
        onDayPress={(day) => setSelectedDate(day.dateString)}
        theme={{
          calendarBackground: "#101820",
          dayTextColor: "#ffffff",
          monthTextColor: "#ff4d4d",
          selectedDayTextColor: "#194f85",
          todayTextColor: "#3f90e0",
          arrowColor: "#3f90e0",
        }}
      />

      <View style={styles.detailsBox}>
        <Text style={styles.detailsTitle}>{selectedDate}</Text>

        <Text style={styles.sectionTitle}>Habits Completed</Text>
        {habitsForDate.length === 0 ? (
          <Text style={styles.empty}>No habits completed.</Text>
        ) : (
          habitsForDate.map((habit) => (
            <Text key={habit.id} style={styles.item}>
              • {habit.name}
            </Text>
          ))
        )}

        <Text style={styles.sectionTitle}>Workouts Logged</Text>
        {workoutsForDate.length === 0 ? (
          <Text style={styles.empty}>No workouts logged.</Text>
        ) : (
          workoutsForDate.map((workout) => (
            <Text key={workout.id} style={styles.item}>
              • {workout.workoutType} — {workout.duration} minutes
            </Text>
          ))
        )}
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
    color: "#ff4d4d",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 20,
  },
  subtitle: {
    color: "#1e2737",
    marginBottom: 20,
  },
  detailsBox: {
    backgroundColor: "#101820",
    padding: 18,
    borderRadius: 18,
    marginTop: 20,
  },
  detailsTitle: {
    color: "#3f90e0",
    fontSize: 22,
    fontWeight: "bold",
  },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 18,
  },
  item: {
    color: "#d6d6d6",
    marginTop: 8,
  },
  empty: {
    color: "#7d8a96",
    marginTop: 8,
  },
});

