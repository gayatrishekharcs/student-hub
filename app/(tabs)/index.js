import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Home() {
  const router = useRouter();
  const [roomCode, setRoomCode] = useState("");

  // ✅ JOIN ROOM
  const joinRoom = () => {
    const code = roomCode.trim();

    if (!code) {
      alert("Enter room code ❌");
      return;
    }

    router.push(`/selectSubject?type=join&roomCode=${code}`);
  };

  // ✅ CREATE ROOM
  const createRoom = () => {
    router.push("/selectSubject?type=create");
  };

  return (
    <ScrollView style={styles.container}>
      {/* 👋 Header */}
      <Text style={styles.title}>👋 Welcome back</Text>
      <Text style={styles.subtitle}>Let’s focus and study 🚀</Text>

      {/* 🔥 STATS */}
      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🔥 Streak</Text>
          <Text style={styles.cardValue}>5 Days</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>⏱ Study Time</Text>
          <Text style={styles.cardValue}>12h</Text>
        </View>
      </View>

      {/* 🎯 DAILY GOAL */}
      <View style={styles.goalBox}>
        <Text style={styles.goalText}>🎯 Daily Goal: 2 hours</Text>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
      </View>

      {/* ➕ CREATE ROOM */}
      <TouchableOpacity style={styles.primaryBtn} onPress={createRoom}>
        <Text style={styles.btnText}>➕ Create Room</Text>
      </TouchableOpacity>

      {/* 🔗 JOIN ROOM */}
      <TextInput
        placeholder="Enter Room Code"
        value={roomCode}
        onChangeText={(text) => setRoomCode(text)}
        style={styles.input}
      />

      <TouchableOpacity style={styles.secondaryBtn} onPress={joinRoom}>
        <Text style={styles.btnText}>🔗 Join Room</Text>
      </TouchableOpacity>

      {/* 📚 SUBJECT SHORTCUTS */}
      <Text style={styles.section}>📚 Quick Subjects</Text>

      <View style={styles.subjectRow}>
        {["Physics", "Math", "Chemistry"].map((sub, i) => (
          <TouchableOpacity
            key={i}
            style={styles.subjectCard}
            onPress={() => router.push("/selectSubject?type=create")}
          >
            <Text>{sub}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 💡 MOTIVATION */}
      <View style={styles.quoteBox}>
        <Text style={styles.quote}>“Small progress is still progress 🚀”</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#666",
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    width: "48%",
    elevation: 3,
  },

  cardTitle: {
    color: "#888",
    fontSize: 12,
  },

  cardValue: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
  },

  goalBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },

  goalText: {
    marginBottom: 10,
  },

  progressBar: {
    height: 10,
    backgroundColor: "#ddd",
    borderRadius: 10,
  },

  progressFill: {
    width: "60%",
    height: "100%",
    backgroundColor: "#3B82F6",
    borderRadius: 10,
  },

  primaryBtn: {
    backgroundColor: "#3B82F6",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },

  secondaryBtn: {
    backgroundColor: "#10B981",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },

  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
  },

  section: {
    fontWeight: "bold",
    marginBottom: 10,
  },

  subjectRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  subjectCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    width: "30%",
    alignItems: "center",
  },

  quoteBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
  },

  quote: {
    fontStyle: "italic",
    textAlign: "center",
  },
});
