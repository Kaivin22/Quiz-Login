import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen 
        name="google-account-chooser" 
        options={{
          presentation: 'transparentModal',
          animation: 'fade',
        }} 
      />
    </Stack>
  );
}
