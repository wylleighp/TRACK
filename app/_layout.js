import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1e2737",
        },
        headerTintColor: "#3f90e0",
        drawerStyle: {
          backgroundColor: "#1e2737",
          width: 260,
        },
        drawerActiveTintColor: "#3f90e0",
        drawerInactiveTintColor: "#3f90e0",
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Dashboard",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="grid-outline" color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="habits"
        options={{
          title: "Habits",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="checkmark-circle-outline" color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="fitness"
        options={{
          title: "Fitness",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="barbell-outline" color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="calendar"
        options={{
          title: "Calendar",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="stats"
        options={{
          title: "Stats",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="stats-chart-outline" color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="assistant"
        options={{
          title: "AI Coach",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="chatbubble-ellipses-outline" color={color} size={size} />
          ),
        }}
      />
    </Drawer>
  );
}