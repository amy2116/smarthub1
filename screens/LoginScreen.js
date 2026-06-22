import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import API from "../api";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "https://smarthub-backend-gykc.onrender.com/api";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const login = async () => {
    try {
      const res = await API.post("/auth/login", {
  username,
  password,
});

      await AsyncStorage.setItem("token", res.data.token);
      await AsyncStorage.setItem("user", JSON.stringify(res.data.user));
        Alert.alert(
      "Success",
      "Login Successful"
      );
      navigation.replace("Main");
    } catch (err) {
      Alert.alert("Login Failed", "Invalid Username or Password");
    }
  };

  return (
    <LinearGradient colors={["#E9D8FD", "#B794F4"]} style={styles.background}>
      <View style={styles.container}>
        <View style={styles.brandCard}>
          <Text style={styles.logo}>SmartHub</Text>
          <Text style={styles.subtitle}>Welcome Back</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Login</Text>

          <TextInput
            placeholder="Username"
            placeholderTextColor="#A0AEC0"
            value={username}
            onChangeText={setUsername}
            style={styles.input}
          />

          <TextInput
            placeholder="Password"
            placeholderTextColor="#A0AEC0"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.buttonWrapper}
            onPress={login}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#667EEA', '#764BA2']}
              style={styles.button}
            >
              <Text style={styles.buttonText}>Login</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("Register")}
          >
            <Text style={styles.link}>Don't have an account? Register</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
  },
  brandCard: {
    backgroundColor: "rgba(255,255,255,0.55)",
    borderRadius: 24,
    padding: 24,
    marginBottom: 25,
    alignItems: "center",
    shadowColor: "#805AD5",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
  logo: {
    fontSize: 42,
    fontWeight: "900",
    color: "#2D3748",
  },
  subtitle: {
    marginTop: 10,
    textAlign: "center",
    color: "#4A5568",
    fontSize: 16,
  },
  card: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 24,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 24,
    color: "#1A202C",
  },
  input: {
    backgroundColor: "#EDF2FF",
    padding: 16,
    borderRadius: 18,
    marginBottom: 16,
    color: "#1A202C",
    fontSize: 15,
  },
  buttonWrapper: {
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 20,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 18,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "800",
  },
  link: {
    textAlign: "center",
    color: "#667EEA",
    fontWeight: "700",
    fontSize: 14,
  },
});