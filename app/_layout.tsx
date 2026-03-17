import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Registro de Sensor" }} />
      <Stack.Screen name="visualizacion" options={{ title: "Visualización" }} />
    </Stack>
  );
}
