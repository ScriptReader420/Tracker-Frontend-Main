

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage'; // ⬅️ NEW IMPORT

// --- INTERFACE AND CONTEXT (No Change) ---
interface CalorieGoalContextType {
  calorieGoal: number;
  setCalorieGoal: (goal: number) => void;
  // We'll also add a function to reset the goal for a clean logout
  resetCalorieGoal: () => void; // ⬅️ NEW FUNCTION FOR LOGOUT
}

const CalorieGoalContext = createContext<CalorieGoalContextType | undefined>(undefined);

// --- PROVIDER COMPONENT (Modified) ---
export const CalorieGoalProvider = ({ children }: { children: ReactNode }) => {
  
  // Initial state uses a default value (e.g., 2000)
  const [calorieGoal, setCalorieGoal] = useState(2000);
  const [isLoading, setIsLoading] = useState(true); // ⬅️ NEW: Tracks if data is loaded

  const DEFAULT_GOAL = 2000;

  // 1. Load Data from AsyncStorage on Mount
  useEffect(() => {
    const loadGoal = async () => {
      try {
        const savedGoal = await AsyncStorage.getItem('dailyGoal');
        if (savedGoal !== null) {
          // Parse the saved string value to an integer
          setCalorieGoal(parseInt(savedGoal, 10)); 
        }
      } catch (error) {
        console.error("Error loading calorie goal from storage:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadGoal();
  }, []); // Empty dependency array means it runs once on mount

  // 2. Save Data to AsyncStorage whenever calorieGoal changes
  useEffect(() => {
    // Only save if the initial load is complete
    if (!isLoading) {
      AsyncStorage.setItem('dailyGoal', calorieGoal.toString())
        .catch(error => console.error("Error saving calorie goal:", error));
    }
  }, [calorieGoal, isLoading]);

  // 3. Reset Function for Logout
  const resetCalorieGoal = () => {
      setCalorieGoal(DEFAULT_GOAL);
      // AsyncStorage item will be updated by the useEffect above
  }

  // Prevent rendering children until data is loaded
  if (isLoading) {
    // You can return a loading screen component here instead of null
    return null; 
  }

  return (
    <CalorieGoalContext.Provider 
        value={{ 
            calorieGoal, 
            setCalorieGoal, 
            resetCalorieGoal // ⬅️ ADDED TO CONTEXT VALUE
        }}
    >
      {children}
    </CalorieGoalContext.Provider>
  );
};

// --- CUSTOM HOOK (Slightly adjusted for clarity) ---
export const useCalorieGoal = () => {
  const context = useContext(CalorieGoalContext);
  if (context === undefined) {
    throw new Error('useCalorieGoal must be used within a CalorieGoalProvider');
  }
  return context;
};