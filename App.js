import {
  SafeAreaView,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  FlatList,
  View,
} from "react-native";

import { useState, useEffect } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [workout, setWorkout] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");

  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
  loadWorkouts();
}, []);

useEffect(() => {
  saveWorkouts();
}, [workouts]);

async function saveWorkouts() {
  try {
    await AsyncStorage.setItem(
      "workouts",
      JSON.stringify(workouts)
    );
  } catch (error) {
    console.log("Error saving workouts:", error);
  }
}


  async function loadWorkouts() {
  try {
    const savedWorkouts = await AsyncStorage.getItem("workouts");

    if (savedWorkouts !== null) {
      setWorkouts(JSON.parse(savedWorkouts));
    }
  } catch (error) {
    console.log("Error loading workouts:", error);
  }
}

  function addWorkout() {
  if (!workout || !duration || !calories) {
    return;
  }

  const newWorkout = {
    id: Date.now().toString(),
    workout: workout,
    duration: duration,
    calories: calories,
  };

  setWorkouts([...workouts, newWorkout]);

  setWorkout("");
  setDuration("");
  setCalories("");
}

function deleteWorkout(id) {
  const updatedWorkouts = workouts.filter(
    (item) => item.id !== id
  );

  setWorkouts(updatedWorkouts);
}

const totalWorkouts = workouts.length;

const totalDuration = workouts.reduce(
  (total, item) => total + Number(item.duration),
  0
);

const totalCalories = workouts.reduce(
  (total, item) => total + Number(item.calories),
  0
);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🏋️ Fitness Tracker</Text>

      <Text style={styles.subtitle}>
        Track your workouts and stay active!
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Workout type"
        value={workout}
        onChangeText={setWorkout}
      />

      <TextInput
        style={styles.input}
        placeholder="Duration (minutes)"
        keyboardType="numeric"
        value={duration}
        onChangeText={setDuration}
      />

      <TextInput
        style={styles.input}
        placeholder="Calories burned"
        keyboardType="numeric"
        value={calories}
        onChangeText={setCalories}
      />

      <Pressable style={styles.button} onPress={addWorkout}>
        <Text style={styles.buttonText}>➕ Add Workout</Text>
      </Pressable>
      <View style={styles.summary}>
  <Text style={styles.summaryTitle}>📊 Your Progress</Text>

  <View style={styles.summaryRow}>
    <View style={styles.summaryItem}>
      <Text style={styles.summaryNumber}>
        {totalWorkouts}
      </Text>

      <Text style={styles.summaryLabel}>
        Workouts
      </Text>
    </View>

    <View style={styles.summaryItem}>
      <Text style={styles.summaryNumber}>
        {totalDuration}
      </Text>

      <Text style={styles.summaryLabel}>
        Minutes
      </Text>
    </View>

    <View style={styles.summaryItem}>
      <Text style={styles.summaryNumber}>
        {totalCalories}
      </Text>

      <Text style={styles.summaryLabel}>
        Calories
      </Text>
    </View>
  </View>
</View>

      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
  <View style={styles.workoutCard}>
    <Text style={styles.workoutName}>
      🏃 {item.workout}
    </Text>

    <Text style={styles.workoutInfo}>
      ⏱️ {item.duration} minutes
    </Text>

    <Text style={styles.workoutInfo}>
      🔥 {item.calories} calories
    </Text>

    <Pressable
      style={styles.deleteButton}
      onPress={() => deleteWorkout(item.id)}
    >
      <Text style={styles.deleteButtonText}>Delete</Text>
    </Pressable>
  </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#65d7e69c",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  summary: {
  backgroundColor: "#ffffff",
  padding: 20,
  borderRadius: 16,
  marginBottom: 20,
  elevation: 4,
},

summaryTitle: {
  fontSize: 21,
  fontWeight: "bold",
  color: "#222",
  marginBottom: 20,
},

summaryRow: {
  flexDirection: "row",
  justifyContent: "space-between",
},

summaryItem: {
  flex: 1,
  alignItems: "center",
},

summaryNumber: {
  fontSize: 26,
  fontWeight: "bold",
  color: "#0c65ca",
},

summaryLabel: {
  fontSize: 13,
  color: "#777",
  marginTop: 5,
},
  
deleteButton: {
  backgroundColor: "#e53935",
  padding: 10,
  borderRadius: 8,
  alignItems: "center",
  marginTop: 15,
},

deleteButtonText: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "bold",
},

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0c65ca",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 10,
    marginBottom: 30,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    fontSize: 17,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#0c65ca",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  workoutCard: {
  backgroundColor: "#ffffff",
  padding: 18,
  borderRadius: 14,
  marginBottom: 15,
  elevation: 3,
},

workoutName: {
  fontSize: 20,
  fontWeight: "bold",
  color: "#222",
  marginBottom: 10,
},

workoutInfo: {
  fontSize: 15,
  color: "#666",
  marginTop: 5,
},
});