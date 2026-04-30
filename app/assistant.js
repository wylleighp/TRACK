import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
const API_URL = "http://127.0.0.1:3001/coach";

export default function Assistant() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      role: "assistant",
      text: "Welcome to TRACK AI Coach. Ask me about habits, workouts, consistency, or motivation.",
    },
  ]);

  async function sendMessage() {
  if (!message.trim()) return;

  const userMessage = {
    role: "user",
    text: message,
  };

  setChat((prev) => [...prev, userMessage]);
  setMessage("");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userMessage.text,
      }),
    });

    const data = await response.json();

    setChat((prev) => [
      ...prev,
      {
        role: "assistant",
        text: data.reply || "No response from AI.",
      },
    ]);
  } catch (error) {
    setChat((prev) => [
      ...prev,
      {
        role: "assistant",
        text: "Could not connect to AI. Make sure backend is running.",
      },
    ]);
  }
}

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Coach</Text>
      <Text style={styles.subtitle}>Ask for habit and fitness advice.</Text>

      <ScrollView style={styles.chatBox}>
        {chat.map((item, index) => (
          <View
            key={index}
            style={[
              styles.bubble,
              item.role === "user" ? styles.userBubble : styles.aiBubble,
            ]}
          >
            <Text style={styles.bubbleText}>{item.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Ask TRACK AI..."
          placeholderTextColor="#7d8a96"
          value={message}
          onChangeText={setMessage}
        />

        <Pressable style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
    </View>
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
  chatBox: {
    flex: 1,
    backgroundColor: "#1e2737",
    borderRadius: 18,
    padding: 15,
  },
  bubble: {
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
  },
  userBubble: {
    backgroundColor: "#245cff",
    alignSelf: "flex-end",
  },
  aiBubble: {
    backgroundColor: "#101921",
    alignSelf: "flex-start",
  },
  bubbleText: {
    color: "#ffffff",
  },
  inputRow: {
    flexDirection: "row",
    marginTop: 15,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#182430",
    color: "#ffffff",
    padding: 15,
    borderRadius: 14,
  },
  sendButton: {
    backgroundColor: "#3f90e0",
    padding: 15,
    borderRadius: 14,
    justifyContent: "center",
  },
  sendText: {
    fontWeight: "bold",
    color: "#001b14",
  },
});

