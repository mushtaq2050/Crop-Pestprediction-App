import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CustomButton from "../components/CustomButton";
import colors from "../constants/colors";
import { router } from "expo-router";

export default function Dashboard() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const fetchUserName = async () => {
      const name = await AsyncStorage.getItem("userName");
      if (name) setUserName(name);
    };
    fetchUserName();
  }, []);

  // ✅ LOGOUT FUNCTION
  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("userName");
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      {/* ✅ HEADER ROW */}
      <View style={styles.headerRow}>
        <Text style={styles.header}>Dashboard</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
  <Text style={styles.logoutText}>Logout</Text>
</TouchableOpacity>

      </View>

      {/* ✅ CENTER CONTENT */}
      <View style={styles.centerContent}>
        <Text style={styles.userName}>🌾 {userName}</Text>
        <Text style={styles.subtitle}>
          Protect your crops with early pest warnings
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Actions</Text>

          <CustomButton
            title="Add Crop"
            onPress={() => router.push("/add-crop")}
          />

          <CustomButton
            title="Pest Alerts"
            onPress={() => router.push("/alerts")}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 50, // ✅ spacing for mobile
    paddingHorizontal: 20,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.text,
  },
logoutButton: {
  paddingHorizontal: 16,
  paddingVertical: 7,
  borderRadius: 8,
  backgroundColor: colors.text, // ✅ same as Dashboard text color
},

logoutText: {
  fontSize: 14,
  fontWeight: "600",
  color: "#fff", // ✅ white text
},


  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  userName: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
    color: colors.text,
  },

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 25,
    color: colors.muted,
  },

  card: {
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: 14,
    width: "100%",
    elevation: 4,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: colors.text,
  },
});
