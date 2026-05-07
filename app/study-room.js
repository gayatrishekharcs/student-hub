import { Audio } from "expo-av";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function StudyRoom() {
  const router = useRouter();
  const { subject, code } = useLocalSearchParams();

  const [time, setTime] = useState(1500);
  const [users, setUsers] = useState(["You"]);

  // ✅ CHAT (no TypeScript errors)
  const [chat, setChat] = useState([]);
  const [message, setMessage] = useState("");

  const [showCamera, setShowCamera] = useState(false);
  const [recording, setRecording] = useState(null);

  const [permission, requestPermission] = useCameraPermissions();

  // ✅ PERMISSIONS
  const requestPermissions = async () => {
    const cam = await requestPermission();
    const mic = await Audio.requestPermissionsAsync();

    if (!cam.granted || mic.status !== "granted") {
      alert("Permission denied ❌");
      return false;
    }
    return true;
  };

  // 🎤 START RECORDING
  const startRecording = async () => {
    try {
      const granted = await requestPermissions();
      if (!granted) return;

      const rec = new Audio.Recording();
      await rec.prepareToRecordAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY,
      );
      await rec.startAsync();

      setRecording(rec);
      alert("Recording started 🎤");
    } catch (err) {
      console.log(err);
    }
  };

  // ⏹ STOP RECORDING
  const stopRecording = async () => {
    if (!recording) return;

    try {
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();

      setChat((prev) => [...prev, { type: "audio", uri: uri }]);

      setRecording(null);
    } catch (err) {
      console.log(err);
    }
  };

  // ⏱ TIMER
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // 👥 USERS
  useEffect(() => {
    const names = ["Amit", "Priya", "Rahul", "Sneha", "Kiran"];

    const interval = setInterval(() => {
      setUsers((prev) => {
        const available = names.filter((n) => !prev.includes(n));

        if (available.length > 0) {
          return [
            ...prev,
            available[Math.floor(Math.random() * available.length)],
          ];
        } else {
          return ["You"];
        }
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.subjectTitle}>
        📘 {subject} | Room: {code}
      </Text>

      {/* CAMERA */}
      {showCamera && (
        <CameraView
          style={{ width: "100%", height: 200, marginBottom: 10 }}
          facing="front"
        />
      )}

      {/* RESOURCES */}
      <TouchableOpacity
        style={styles.resourceBtn}
        onPress={() =>
          router.push({
            pathname: "/resources",
            params: { subject },
          })
        }
      >
        <Text style={styles.resourceText}>📚 Open Study Resources</Text>
      </TouchableOpacity>

      {/* TIMER */}
      <Text style={styles.timer}>
        ⏱ {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, "0")}
      </Text>

      {/* USERS */}
      <View style={styles.grid}>
        {users.map((user, index) => (
          <View key={index} style={styles.user}>
            <Text>👤 {user}</Text>
          </View>
        ))}
      </View>

      {/* CONTROLS */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.controlBtn}
          onPress={recording ? stopRecording : startRecording}
        >
          <Text>{recording ? "⏹" : "🎤"}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.controlBtn}
          onPress={async () => {
            if (showCamera) {
              setShowCamera(false);
            } else {
              const granted = await requestPermissions();
              if (granted) setShowCamera(true);
            }
          }}
        >
          <Text>{showCamera ? "❌" : "📷"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.leaveBtn} onPress={() => router.back()}>
          <Text style={{ color: "white" }}>Leave</Text>
        </TouchableOpacity>
      </View>

      {/* CHAT */}
      <View style={styles.chatBox}>
        <Text style={styles.chatTitle}>💬 Chat</Text>

        {/* ✅ FIXED CHAT DISPLAY */}
        {chat.map((msg, i) => {
          if (msg.type === "text") {
            return <Text key={i}>You: {msg.text}</Text>;
          }

          if (msg.type === "audio") {
            return (
              <TouchableOpacity
                key={i}
                onPress={async () => {
                  const { sound } = await Audio.Sound.createAsync({
                    uri: msg.uri,
                  });
                  await sound.playAsync();
                }}
                style={{
                  backgroundColor: "#3b82f6",
                  padding: 10,
                  borderRadius: 10,
                  marginVertical: 5,
                }}
              >
                <Text style={{ color: "white" }}>🎧 Voice Message ▶</Text>
              </TouchableOpacity>
            );
          }
        })}

        <View style={styles.chatInputRow}>
          <TextInput
            placeholder="Type a message..."
            value={message}
            onChangeText={setMessage}
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.sendBtn}
            onPress={() => {
              if (message.trim() !== "") {
                setChat((prev) => [...prev, { type: "text", text: message }]);
                setMessage("");
              }
            }}
          >
            <Text style={{ color: "white" }}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f7fb" },

  subjectTitle: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  resourceBtn: {
    backgroundColor: "#6366f1",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },

  resourceText: { color: "white", fontWeight: "bold" },

  timer: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  user: {
    width: "48%",
    height: 80,
    backgroundColor: "#fff",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },

  controlBtn: {
    padding: 15,
    backgroundColor: "#ddd",
    borderRadius: 10,
  },

  leaveBtn: {
    padding: 15,
    backgroundColor: "red",
    borderRadius: 10,
  },

  chatBox: { marginTop: 10 },

  chatTitle: { fontWeight: "bold", marginBottom: 10 },

  chatInputRow: {
    flexDirection: "row",
    marginTop: 10,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginRight: 10,
  },

  sendBtn: {
    backgroundColor: "#3b82f6",
    padding: 10,
    borderRadius: 10,
  },
});
