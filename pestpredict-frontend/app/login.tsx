import { View, Text, Alert, ScrollView } from "react-native";
import { useState } from "react";
import API from "../services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import InputField from "../components/InputField";
import CustomButton from "../components/CustomButton";
import { useRouter } from "expo-router";
import colors from "../constants/colors";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      await AsyncStorage.setItem("token", res.data.token);
      await AsyncStorage.setItem("userName", res.data.name); // save name

      Alert.alert("Success", "Login successful");
      router.push("/dashboard");
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Login failed");
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        paddingHorizontal: 20,
        paddingTop: 80,
        paddingBottom: 50,
        backgroundColor: colors.background,
      }}
    >
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 30, color: colors.text }}>
        Login
      </Text>

      <InputField placeholder="Email" value={email} onChangeText={setEmail} />
      <InputField
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <CustomButton title="Login" onPress={handleLogin} />

      <Text
  style={{
    textAlign: "center",
    marginTop: 15,
    color: colors.text, // ✅ same as dashboard
  }}
  onPress={() => router.push("/signup")}
>
  New user? Sign Up
</Text>


    </ScrollView>
  );
}
