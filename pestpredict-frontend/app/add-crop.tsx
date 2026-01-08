import { ScrollView, View, Text, Alert } from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../services/api";
import InputField from "../components/InputField";
import CustomButton from "../components/CustomButton";
import colors from "../constants/colors";
import CropDropdown from "../components/CropDropdown";

export default function AddCrop() {
  const [cropName, setCropName] = useState("");
  const [location, setLocation] = useState("");
  const [plantingDate, setPlantingDate] = useState("");

  const handleAddCrop = async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      if (!token) {
        Alert.alert("Error", "You must be logged in to add a crop");
        return;
      }

      const res = await API.post(
        "/crops",
        { cropName, location, plantingDate },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      Alert.alert("Success", "Crop added successfully");
      setCropName(""); setLocation(""); setPlantingDate("");
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Failed to add crop");
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 50,
        backgroundColor: colors.background,
      }}
    >
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 30, color: colors.text }}>
        Add Crop
      </Text>

   <CropDropdown value={cropName} onChange={setCropName} />
      <InputField placeholder="Location" value={location} onChangeText={setLocation} />
      <InputField placeholder="Planting Date (YYYY-MM-DD)" value={plantingDate} onChangeText={setPlantingDate} />

      <CustomButton title="Add Crop" onPress={handleAddCrop} />
    </ScrollView>
  );
}
