import AsyncStorage from "@react-native-async-storage/async-storage";

const HABITS_KEY = "TRACK_HABITS";
const WORKOUTS_KEY = "TRACK_WORKOUTS";

export async function getHabits() {
  const data = await AsyncStorage.getItem(HABITS_KEY);
  return data ? JSON.parse(data) : [];
}

export async function saveHabits(habits) {
  await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
}

export async function getWorkouts() {
  const data = await AsyncStorage.getItem(WORKOUTS_KEY);
  return data ? JSON.parse(data) : [];
}

export async function saveWorkouts(workouts) {
  await AsyncStorage.setItem(WORKOUTS_KEY, JSON.stringify(workouts));
}

export function todayDate() {
  return new Date().toISOString().split("T")[0];
}
