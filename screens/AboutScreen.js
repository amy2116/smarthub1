import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AboutScreen({ navigation }) {
  const logout = async () => {
    try {
      await AsyncStorage.removeItem("token");
      await AsyncStorage.removeItem("user");

      Alert.alert("Success", "Logged out successfully");

      navigation.replace("Login");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Logout failed");
    }
  };

  return (
    <LinearGradient colors={["#F8FAFC", "#E9D8FD"]} style={styles.background}>
      <View style={styles.container}>
        <View style={styles.headerCard}>
          <Text style={styles.title}>About SmartHub</Text>
          <Text style={styles.subtitle}>
            A polished campus companion that brings navigation, clubs, announcements, and library resources into one place.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardHeading}>What SmartHub offers</Text>

          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>📍</Text>
            <Text style={styles.featureText}>Campus Navigation</Text>
          </View>
          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>📢</Text>
            <Text style={styles.featureText}>Announcements</Text>
          </View>
          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>👥</Text>
            <Text style={styles.featureText}>Student Clubs</Text>
          </View>
          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>📚</Text>
            <Text style={styles.featureText}>Digital Library</Text>
          </View>
          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>💬</Text>
            <Text style={styles.featureText}>Discussion Forums</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={logout}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={["#667EEA", "#764BA2"]}
            style={styles.logoutGradient}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </LinearGradient>
        </TouchableOpacity>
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
    padding: 20,
  },
  headerCard: {
    backgroundColor: "white",
    borderRadius: 25,
    padding: 22,
    marginBottom: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#2D3748",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#4A5568",
    lineHeight: 24,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 24,
    padding: 22,
    marginBottom: 25,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  cardHeading: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1A202C",
    marginBottom: 18,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  featureIcon: {
    fontSize: 20,
    marginRight: 14,
  },
  featureText: {
    fontSize: 16,
    color: "#334155",
    fontWeight: "600",
  },
  logoutButton: {
    borderRadius: 20,
    overflow: "hidden",
  },
  logoutGradient: {
    paddingVertical: 15,
    borderRadius: 20,
  },
  logoutText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "800",
  },
});