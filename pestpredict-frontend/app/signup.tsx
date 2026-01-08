import { ScrollView, Text, Alert } from "react-native";
import { useState } from "react";
import API from "../services/api";
import InputField from "../components/InputField";
import CustomButton from "../components/CustomButton";
import { useRouter } from "expo-router";
import colors from "../constants/colors";

export default function Signup() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      const res = await API.post("/auth/register", { name, email, password });
      Alert.alert("Success", res.data.message);
      router.push("/login");
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Signup failed");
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
        Sign Up
      </Text>

      <InputField placeholder="Name" value={name} onChangeText={setName} />
      <InputField placeholder="Email" value={email} onChangeText={setEmail} />
      <InputField
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <CustomButton title="Sign Up" onPress={handleSignup} />

      <Text
  style={{
    textAlign: "center",
    marginTop: 15,
    color: colors.text, // ✅ same as dashboard
  }}
  onPress={() => router.push("/login")}
>
  Already have an account? Login
</Text>

    </ScrollView>
  );
}
