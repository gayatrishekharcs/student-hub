import { useLocalSearchParams, useRouter } from "expo-router";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { db } from "../firebaseConfig";

export default function SelectSubject() {
  const router = useRouter();
  const { type, roomCode } = useLocalSearchParams();

  const actionType = Array.isArray(type) ? type[0] : type;
  const codeParam = Array.isArray(roomCode) ? roomCode[0] : roomCode;

  const subjects = [
    "Physics",
    "Chemistry",
    "Mathematics",
    "Biology",
    "Computer Science",
    "Statistics",
  ];

  // ✅ FIXED (removed TypeScript)
  const handleSelect = async (subject) => {
    try {
      if (actionType === "create") {
        const code = Math.floor(1000 + Math.random() * 9000).toString();

        await setDoc(doc(db, "rooms", code), {
          code,
          subject,
          createdAt: Date.now(),
        });

        alert("Room Created ✅ Code: " + code);

        router.push(`/study-room?subject=${subject}&code=${code}`);
      } else {
        if (!codeParam) {
          alert("Invalid room code ❌");
          return;
        }

        const docRef = doc(db, "rooms", codeParam);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
          alert("Room not found ❌");
          return;
        }

        if (docSnap.data().subject !== subject) {
          alert("Wrong subject ❌");
          return;
        }

        router.push(`/study-room?subject=${subject}&code=${codeParam}`);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Select Subject</Text>

      {subjects.map((sub, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => handleSelect(sub)}
        >
          <Text style={styles.text}>{sub}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  card: {
    backgroundColor: "#3b82f6",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  text: { color: "white", fontWeight: "bold" },
});
