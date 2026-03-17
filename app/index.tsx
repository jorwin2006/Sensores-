import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function RegisterScreen() {
  const router = useRouter();

  const [sensorName, setSensorName] = useState("");
  const [threshold, setThreshold] = useState("");
  const [signalType, setSignalType] = useState("");

  const [nameError, setNameError] = useState("");
  const [thresholdError, setThresholdError] = useState("");

  const validateName = (text: string) => {
    setSensorName(text);

    const regex = /^[a-zA-Z0-9\s]*$/;

    if (text.trim().length === 0) {
      setNameError("El nombre del sensor es obligatorio.");
      return false;
    }

    if (!regex.test(text)) {
      setNameError("El nombre no debe contener caracteres especiales.");
      return false;
    }

    setNameError("");
    return true;
  };

  const validateThreshold = () => {
    if (threshold.trim().length === 0) {
      setThresholdError("El umbral es obligatorio.");
      return false;
    }

    const value = Number(threshold);

    if (isNaN(value)) {
      setThresholdError("El umbral debe ser numérico.");
      return false;
    }

    if (value < 0 || value > 100) {
      setThresholdError("El umbral debe estar entre 0 y 100.");
      return false;
    }

    setThresholdError("");
    return true;
  };

  const isFormValid = useMemo(() => {
    const nameOk =
      sensorName.trim().length > 0 && /^[a-zA-Z0-9\s]+$/.test(sensorName);

    const thresholdNumber = Number(threshold);
    const thresholdOk =
      threshold.trim().length > 0 &&
      !isNaN(thresholdNumber) &&
      thresholdNumber >= 0 &&
      thresholdNumber <= 100;

    const signalOk = signalType.trim().length > 0;

    return nameOk && thresholdOk && signalOk;
  }, [sensorName, threshold, signalType]);

  const handleSubmit = () => {
    const nameOk = validateName(sensorName);
    const thresholdOk = validateThreshold();

    if (!signalType) {
      Alert.alert("Validación", "Debes seleccionar un tipo de señal.");
      return;
    }

    if (!nameOk || !thresholdOk) {
      Alert.alert("Validación", "Corrige los campos antes de continuar.");
      return;
    }

    router.push({
      pathname: "/visualizacion",
      params: {
        name: sensorName,
        threshold,
        signalType,
      },
    });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.container}>
          <Text style={styles.title}>Registro de Sensor Virtual</Text>
          <Text style={styles.subtitle}>
            Completa los datos para configurar el sensor.
          </Text>

          <View style={styles.card}>
            <Text style={styles.label}>Nombre del sensor</Text>
            <TextInput
              style={styles.input}
              placeholder="Ejemplo: Sensor Patio 1"
              value={sensorName}
              onChangeText={validateName}
            />
            {nameError ? <Text style={styles.error}>{nameError}</Text> : null}

            <Text style={styles.label}>Umbral de alerta</Text>
            <TextInput
              style={styles.input}
              placeholder="Valor entre 0 y 100"
              keyboardType="numeric"
              value={threshold}
              onChangeText={setThreshold}
              onBlur={validateThreshold}
            />
            {thresholdError ? (
              <Text style={styles.error}>{thresholdError}</Text>
            ) : null}

            <Text style={styles.label}>Tipo de señal</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={signalType}
                onValueChange={(itemValue) => setSignalType(String(itemValue))}
              >
                <Picker.Item label="Seleccione una opción" value="" />
                <Picker.Item label="Digital" value="Digital" />
                <Picker.Item label="Analógica" value="Analógica" />
              </Picker>
            </View>

            <Pressable
              style={[styles.button, !isFormValid && styles.buttonDisabled]}
              onPress={handleSubmit}
              disabled={!isFormValid}
            >
              <Text style={styles.buttonText}>Configurar Sensor</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
    color: "#111827",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#4b5563",
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 18,
    elevation: 3,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 10,
    color: "#111827",
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "#fff",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  error: {
    color: "#dc2626",
    marginTop: 6,
    fontSize: 13,
  },
  button: {
    marginTop: 24,
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#94a3b8",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
