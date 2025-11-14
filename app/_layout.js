// app/_layout.js
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="home" />
      <Stack.Screen name="scan" />
      <Stack.Screen name="result" />
      <Stack.Screen name="description" />
      <Stack.Screen name="reminder" />
      <Stack.Screen name="history" />
      <Stack.Screen name="chatbot" />
    </Stack>
  );
}
