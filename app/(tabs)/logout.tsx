import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
// ⬅️ CHANGE: Imported the correct hook name: useCalorieGoal
import { useCalorieGoal } from '@/constants/CalorieGoalContext'; 

const LogoutScreen = () => {
    // ⬅️ CHANGE: Used the correct hook and destructured the correct function
    const { resetCalorieGoal } = useCalorieGoal(); 

    const handleLogout = async () => {
        try {
            await AsyncStorage.multiRemove([
                'dailyGoal',
                'foodLog',
                'authToken',
            ]);

            // ⬅️ CHANGE: Call the function exported by the context
            if (resetCalorieGoal) {
                resetCalorieGoal();
            }

            router.replace('/'); 

        } catch (error) {
            console.error("Logout failed:", error);
            router.replace('/');
        }
    };
    useEffect(() => {
        // Trigger the logout action as soon as the component mounts
        handleLogout();
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Logging out...</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white', 
    },
    text: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default LogoutScreen;