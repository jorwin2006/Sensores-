import React from "react";
import { Dimensions, Platform, StyleSheet, Text, View } from "react-native";

type GaugeCanvasProps = {
  currentValue: number;
  threshold: number;
};

let SkiaCanvas: any;
let RectShape: any;
let LineShape: any;

if (Platform.OS !== "web") {
  const skia = require("@shopify/react-native-skia");
  SkiaCanvas = skia.Canvas;
  RectShape = skia.Rect;
  LineShape = skia.Line;
}

export default function GaugeCanvas({
  currentValue,
  threshold,
}: GaugeCanvasProps) {
  const safeThreshold = Math.max(0, Math.min(100, threshold));
  const safeCurrent = Math.max(0, Math.min(100, currentValue));

  const chartHeight = 180;
  const canvasWidth = Math.min(Dimensions.get("window").width - 80, 360);

  const thresholdBarHeight = (safeThreshold / 100) * chartHeight;
  const currentBarHeight = (safeCurrent / 100) * chartHeight;

  const currentBarColor = safeCurrent > safeThreshold ? "#dc2626" : "#2563eb";

  // Fallback para WEB: evita el error de CanvasKit
  if (Platform.OS === "web") {
    return (
      <View style={styles.webContainer}>
        <View
          style={[
            styles.webChartArea,
            { width: canvasWidth, height: chartHeight },
          ]}
        >
          <View style={styles.webBarsRow}>
            <View style={styles.webBarColumn}>
              <View
                style={[
                  styles.webBar,
                  {
                    height: thresholdBarHeight,
                    backgroundColor: "#94a3b8",
                  },
                ]}
              />
            </View>

            <View style={styles.webBarColumn}>
              <View
                style={[
                  styles.webBar,
                  {
                    height: currentBarHeight,
                    backgroundColor: currentBarColor,
                  },
                ]}
              />
            </View>
          </View>
        </View>

        <View style={[styles.webLabelsRow, { width: canvasWidth }]}>
          <Text style={styles.webLabel}>Umbral</Text>
          <Text style={styles.webLabel}>Actual</Text>
        </View>
      </View>
    );
  }

  // Nativo: usa Skia real
  const baseY = 220;

  return (
    <View style={styles.nativeContainer}>
      <SkiaCanvas style={{ width: canvasWidth, height: 260 }}>
        <LineShape
          p1={{ x: 30, y: baseY }}
          p2={{ x: canvasWidth - 20, y: baseY }}
          color="#374151"
          strokeWidth={3}
        />

        <LineShape
          p1={{ x: 30, y: 20 }}
          p2={{ x: 30, y: baseY }}
          color="#374151"
          strokeWidth={3}
        />

        <RectShape
          x={80}
          y={baseY - thresholdBarHeight}
          width={70}
          height={thresholdBarHeight}
          color="#94a3b8"
        />

        <RectShape
          x={200}
          y={baseY - currentBarHeight}
          width={70}
          height={currentBarHeight}
          color={currentBarColor}
        />
      </SkiaCanvas>
    </View>
  );
}

const styles = StyleSheet.create({
  nativeContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  webContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  webChartArea: {
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderColor: "#374151",
    justifyContent: "flex-end",
    paddingHorizontal: 30,
  },
  webBarsRow: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
  },
  webBarColumn: {
    width: 80,
    alignItems: "center",
    justifyContent: "flex-end",
    height: "100%",
  },
  webBar: {
    width: 50,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  webLabelsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 8,
  },
  webLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
});
