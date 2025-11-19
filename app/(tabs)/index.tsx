import React, { useEffect, useState, useCallback  } from "react"; // 👈 NEW: Import hooks
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Button,
  GestureResponderEvent,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
const API_URL_BASE = "http://localhost:8000/api/";
const GOAL_API_URL = `${API_URL_BASE}goal/`;
const STORAGE_KEY = "userCalorieGoal";
const AUTH_TOKEN_KEY = "userToken"; // Standardized key for consistency








const getAuthToken = async () => {

    // Uses AsyncStorage for native, or falls back to localStorage for web
    if (Platform.OS === 'android' || Platform.OS === 'ios') {
        return AsyncStorage.getItem(AUTH_TOKEN_KEY); // Assuming you use 'userToken' key
    } else 
    {
        return localStorage.getItem(AUTH_TOKEN_KEY); // Assuming you use 'authToken' key for web
    }
   } ;
const removeAuthToken = async () => {
    if (Platform.OS === 'android' || Platform.OS === 'ios') {
        await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
    } else {
        localStorage.removeItem(AUTH_TOKEN_KEY);
    }
}


export default function TabOneScreen() {
  const [calorieGoal, setCalorieGoal] = useState(0);
  const [inputGoal, setInputGoal] = useState("");
  const [dailyGoal, setDailyGoal] = useState(0);
  const [foodLog, setFoodLog] = useState<{ name: string; calories: number }[]>(
    [],
  );
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [foodName, setFoodName] = useState("");
  const [foodCalories, setFoodCalories] = useState("");
  const totalCalories = foodLog.reduce((sum, item) => sum + item.calories, 0);
  const remainingCalories = calorieGoal - totalCalories;
  
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = await getAuthToken();
      if (token) {
        fetchGoal(token);
  
  }
    };

    checkAuthStatus();
  }, []);
  
  
  
  async function fetchGoal() {
    try {
        const token = await getAuthToken(); 
        if (!token) {
            console.warn("No authentication token found. Cannot fetch goal.");
            return; // Exit if no token
        } 
          const response = await fetch(GOAL_API_URL, {
        method: "GET",
        headers: {"Content-Type": "application/json", "Authorization": `Token ${token}` },
      });
      console.log("Fetch goal response:", response);
      if (response.ok) {
        const data = await response.json();
        const fetchedGoal = data.length > 0 ? data[0].goal : 0;
        setCalorieGoal(fetchedGoal);
        setInputGoal(String(fetchedGoal));
        console.log("Fetched goal from backend:", fetchedGoal);
        // return response;
        // setDailyGoal(response);
      } else {
        console.error("Failed to fetch goal from the backend.");
      }
    } catch (error) {
      console.error("Network error while setting goal:", error);
    }
  }
  useEffect(() => {
    fetchGoal();
  }, []);
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      Platform.OS !== "android" &&
      Platform.OS !== "ios"
    ) {
      const storedGoal = localStorage.getItem(STORAGE_KEY);
      if (storedGoal) {
        const initialGoal = parseInt(storedGoal, 10);
        setCalorieGoal(initialGoal);
        setInputGoal(String(initialGoal));
      }
    }

    const fetchGoal = async () => {
      try {
        const response = await fetch(GOAL_API_URL);
        if (!response.ok) throw new Error("Network response not ok");

        const data = await response.json();
        const fetchedGoal = data.goal || 0;



const fetchFoodData = async () => {
    // 1. Retrieve the token
    const token = await AsyncStorage.getItem('userToken'); 

    if (!token) {
        console.error("User is not logged in.");
        return; 
    }

    try {
        const response = await fetch('http://localhost:8000/food/', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`, 
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch food data: ${response.status}`);
        }

        const foodData = await response.json();
        console.log("Successfully fetched food:", foodData);
        return foodData;
    } catch (error) {
        console.error("Error fetching food:", error);
    }
};

        setCalorieGoal(fetchedGoal);
        setInputGoal(String(fetchedGoal));

        // Update local storage with the latest fetched value
        if (
          typeof window !== "undefined" &&
          Platform.OS !== "android" &&
          Platform.OS !== "ios"
        ) {
          localStorage.setItem(STORAGE_KEY, String(fetchedGoal));
        }
      } catch (error) {
        console.warn(
          "Failed to fetch goal from backend, using local data or default.",
          error,
        );
      }
    };

    fetchGoal();
  }, []);

  const handleSetGoal = async () => {
    const newGoal = parseInt(inputGoal, 10);
    if (isNaN(newGoal) || newGoal <= 0) return;


const token = await getAuthToken();
    if (!token) {
        console.error("User is not logged in. Cannot set goal.");
        return; // Prevent the request if no token is found
    }

   try {
      const response = await fetch(GOAL_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json","Authorization": `Token ${token}`, },
        body: JSON.stringify({ goal: newGoal }),
      });

      if (response.ok) {
        setCalorieGoal(newGoal);

        if (
          typeof window !== "undefined" &&
          Platform.OS !== "android" &&
          Platform.OS !== "ios"
        ) {
          localStorage.setItem(STORAGE_KEY, String(newGoal));
        }
      } else {
        console.error("Failed to update goal on the backend.");
      }
    } catch (error) {
      console.error("Network error while setting goal:", error);
    }
  };

  const handleAddFood = () => {
    const cals = parseInt(foodCalories, 10);
    if (foodName.trim() && cals > 0) {
      setFoodLog([...foodLog, { name: foodName.trim(), calories: cals }]);
      setFoodName("");
      setFoodCalories("");
    }
  };

const handleLogout = async () => {
    await removeAuthToken();
    setAuthToken(null);
    setIsAuthenticated(false);
    setCalorieGoal(0);
    setInputGoal("");
    setFoodLog([]);
    console.log("User logged out and token removed.");
};

 




  const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    appTitle: {
      fontSize: 45,
      textAlign: "center",
      fontWeight: "bold",
      marginBottom: 20,
    },
    headerText: { fontSize: 20, fontWeight: "bold", marginTop: 15 },
    input: {
      height: 40,
      borderColor: "#ccc",
      borderWidth: 1,
      marginBottom: 10,
      paddingHorizontal: 10,
      borderRadius: 5,
    },
    logItem: {
      fontSize: 16,
      padding: 5,
      borderBottomWidth: 1,
      borderBottomColor: "#eee",
    },
  });
  function postdata(event: GestureResponderEvent): void {
    // ignore the gesture event and delegate to the existing handler
    // handleSetGoal is async but we don't need to await it here
    handleSetGoal();
  }
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.appTitle}>CALORIE TRACKER</Text>
        <Text style={styles.headerText}>Daily Goal</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          onChangeText={setInputGoal} // Update state on change
          value={inputGoal}
          placeholder={`Current Goal: ${calorieGoal}`}
        />
        <Button title="Set Goal" onPress={postdata} color="#007AFF" />
        <Text style={styles.headerText}>Summary</Text>
        <Text>Goal: {calorieGoal} cal</Text>
        <Text>Consumed: {totalCalories} cal</Text>
        <Text style={{ fontWeight: "bold" }}>
          Remaining: {remainingCalories} cal
        </Text>
        <Text style={styles.headerText}>Add Food</Text>
        <Text>Food Item</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter food item"
          value={foodName}
          onChangeText={setFoodName}
        />
        <Text>Calories</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter calories"
          value={foodCalories}
          onChangeText={setFoodCalories}
        />
        <Button title="Add Food" onPress={handleAddFood} color="green" />
        <Text style={styles.headerText}>Food Log</Text>
        {foodLog.map((item, index) => (
          <Text key={index} style={styles.logItem}>
            {item.name}: {item.calories} cal
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}
