// app/alerts.tsx
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../services/api";
import colors from "../constants/colors";

const Alerts = () => {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [noCrops, setNoCrops] = useState(false);

  const fetchAlerts = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("token");

      const res = await API.get("/alerts", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.length === 0) {
        const cropsRes = await API.get("/crops", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (cropsRes.data.length === 0) {
          setNoCrops(true);
        } else {
          setNoCrops(false);
        }
      } else {
        setNoCrops(false);
      }

      setAlerts(res.data);
      setLoading(false);
    } catch (err) {
      console.log("Alert fetch error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Top-left corner header */}
      <Text style={styles.header}>Pest Alerts</Text>

      {loading ? (
        <Text style={styles.message}>Loading alerts...</Text>
      ) : noCrops ? (
        <Text style={styles.message}>Please add a crop first</Text>
      ) : alerts.length === 0 ? (
        <Text style={styles.message}>Please add a crop first</Text>
      ) : (
        <FlatList
          data={alerts}
          keyExtractor={(item, index) => item._id || `${item.cropId}-${index}`} // ✅ unique key
          contentContainerStyle={{ paddingTop: 20, paddingBottom: 40 }}
          renderItem={({ item }) => (
            <View style={styles.alertCard}>
              <Text style={styles.alertMessage}>⚠️ {item.message}</Text>
              <Text style={styles.cropInfo}>🌾 Crop: {item.cropName}</Text>
              <Text style={styles.cropInfo}>📍 Location: {item.location}</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default Alerts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "left",
    marginTop: 20,
    marginBottom: 10,
    color: colors.text,
  },
  message: {
    marginTop: 60,
    fontSize: 16,
    textAlign: "center",
    color: colors.muted,
  },
  alertCard: {
    padding: 16, // slightly increased padding for better spacing
    marginBottom: 14, // more spacing between cards
    borderRadius: 10, // smoother corners
    backgroundColor: colors.card,
    elevation: 2, // small shadow for mobile
  },
  alertMessage: {
    fontWeight: "bold",
    color: colors.text,
    fontSize: 16,
  },
  cropInfo: {
    marginTop: 6,
    color: colors.text,
    fontSize: 14,
  },
});
