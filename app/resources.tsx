import { useLocalSearchParams } from "expo-router";
import {
    Linking,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Resources() {
  const { subject } = useLocalSearchParams();

  const subjects = [
    {
      name: "Physics",
      youtube: "https://youtu.be/physics-video",
      notes: "https://drive.google.com/physics-notes",
    },
    {
      name: "Chemistry",
      youtube: "https://youtu.be/chemistry-video",
      notes: "https://drive.google.com/chemistry-notes",
    },
    {
      name: "Mathematics",
      youtube: "https://youtu.be/math-video",
      notes: "https://drive.google.com/math-notes",
    },
    {
      name: "Biology",
      youtube: "https://youtu.be/biology-video",
      notes: "https://drive.google.com/biology-notes",
    },
    {
      name: "Computer Science",
      youtube: "https://youtu.be/cs-video",
      notes: "https://drive.google.com/cs-notes",
    },
    {
      name: "Statistics",
      youtube: "https://youtu.be/stat-video",
      notes: "https://drive.google.com/stat-notes",
    },
  ];

  const selected = subjects.find((s) => s.name === subject);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 {subject} Resources</Text>

      {selected && (
        <>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => Linking.openURL(selected.youtube)}
          >
            <Text style={styles.text}>🎥 Watch YouTube</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => Linking.openURL(selected.notes)}
          >
            <Text style={styles.text}>📄 Open Notes</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  btn: {
    backgroundColor: "#3b82f6",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  text: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
});
