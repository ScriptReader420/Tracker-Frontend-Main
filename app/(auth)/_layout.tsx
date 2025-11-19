import { Stack } from "expo-router";
import { Tabs } from 'expo-router';


export default function AuthLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
    
      <Tabs.Screen name="login" />
    
      <Tabs.Screen name="register" /> 
    
    </Tabs>
  );
}