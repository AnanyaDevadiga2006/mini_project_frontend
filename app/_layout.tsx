// app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* You had both 'index' and 'login' listed. 
        I've consolidated to 'index' as the main login page 
        and removed 'login' as discussed.
      */}
      <Stack.Screen name="index" /> 
      <Stack.Screen name="home" />
      <Stack.Screen name="scan" />
      <Stack.Screen name="result" />
      <Stack.Screen name="description" />
      <Stack.Screen name="reminder" />
      <Stack.Screen name="history" />
      <Stack.Screen name="chatbot" />
      <Stack.Screen name="profile" />
    </Stack>
  );
}