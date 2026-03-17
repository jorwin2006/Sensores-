import Slider from "@react-native-community/slider";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    Alert,
    BackHandler,
    Platform,
    StyleSheet,
    Text,
    View,
} from "react-native";
import GaugeCanvas from "../components/GaugeCanvas";

export default function VisualScreen() {
  const router = useRouter();
  const { name, threshold, signalType } = useLocalSearchParams();

  const sensorName = String(name ?? "Sin nombre");
  const sensorThreshold = Number(threshold ?? 0);
  const sensorSignalType = String(signalType ?? "No definido");

  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (Platform.OS !== "android") return;

    const onBackPress = () => {
      Alert.alert(
        "Confirmar salida",
        "¿Deseas regresar a la pantalla de registro?",
        [
          { text: "Cancelar", style: "cancel" },
          {
            text: "Sí",
            onPress: () => router.back(),
          },
        ],
      );
      return true;
    };

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      onBackPress,
    );

    return () => subscription.remove();
  }, [router]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{sensorName}</Text>
        <Text style={styles.subtitle}>Tipo de señal: {sensorSignalType}</Text>
        <Text style={styles.subtitle}>
          Umbral configurado: {sensorThreshold}
        </Text>
      </View>

      <View style={styles.chartSection}>
        <GaugeCanvas currentValue={currentValue} threshold={sensorThreshold} />

        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View style={[styles.colorBox, { backgroundColor: "#94a3b8" }]} />
            <Text style={styles.legendText}>Umbral: {sensorThreshold}</Text>
          </View>

          <View style={styles.legendItem}>
            <View
              style={[
                styles.colorBox,
                {
                  backgroundColor:
                    currentValue > sensorThreshold ? "#dc2626" : "#2563eb",
                },
              ]}
            />
            <Text style={styles.legendText}>Valor actual: {currentValue}</Text>
          </View>
        </View>
      </View>

      <View style={styles.sliderSection}>
        <Text style={styles.sliderLabel}>Ajustar valor del sensor</Text>

        <Slider
          minimumValue={0}
          maximumValue={100}
          step={1}
          value={currentValue}
          onValueChange={(value) => setCurrentValue(value)}
        />

        <Text style={styles.valueText}>Valor actual: {currentValue}</Text>

        <Text
          style={[
            styles.statusText,
            currentValue > sensorThreshold
              ? styles.alertStatus
              : styles.normalStatus,
          ]}
        >
          {currentValue > sensorThreshold ? "Estado: ALERTA" : "Estado: NORMAL"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    padding: 20,
  },
  header: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#4b5563",
    marginBottom: 4,
  },
  chartSection: {
    flex: 3,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    elevation: 3,
  },
  legendContainer: {
    marginTop: 12,
    width: "100%",
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  colorBox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    marginRight: 10,
  },
  legendText: {
    fontSize: 15,
    color: "#111827",
  },
  sliderSection: {
    flex: 1,
    justifyContent: "center",
    marginTop: 20,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    elevation: 3,
  },
  sliderLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#111827",
  },
  valueText: {
    textAlign: "center",
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  statusText: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 18,
    fontWeight: "700",
  },
  normalStatus: {
    color: "#16a34a",
  },
  alertStatus: {
    color: "#dc2626",
  },
});
