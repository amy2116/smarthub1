import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { StyleSheet } from "react-native";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";

export default function DiscussionsScreen({ navigation }) {
  const [channels, setChannels] = useState([]);

  useEffect(() => {
    axios
      .get("https://smarthub-backend-gykc.onrender.com/api/discussions")
      .then((res) => {
        setChannels(res.data);
      });
  }, []);

  return (
    <View style={styles.screenContainer}>
      <LinearGradient
        colors={["#667EEA", "#764BA2"]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>💬 Discussions</Text>
        <Text style={styles.headerSubtitle}>
          Connect with students and share ideas.
        </Text>
      </LinearGradient>

      <FlatList
        data={channels}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.card}
            onPress={() =>
              navigation.navigate("DiscussionDetails", {
                channel: item,
              })
            }
          >
            <View style={styles.tag}>{/* empty tag for design */}</View>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDesc}>{item.description}</Text>
            <View style={styles.cardFooter}>
              <Text style={styles.members}>👥 {item.members} students</Text>
              <Text style={styles.openText}>Open →</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: "#EDF2FF",
  },
  header: {
    paddingTop: 60,
    paddingBottom: 28,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: "900",
    color: "white",
  },
  headerSubtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.85)",
    marginTop: 8,
    lineHeight: 22,
  },
  listContainer: {
    padding: 20,
    paddingTop: 18,
  },
  card: {
    backgroundColor: "white",
    padding: 22,
    borderRadius: 22,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 18,
    elevation: 6,
  },
  tag: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#667EEA",
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1A202C",
    marginBottom: 10,
  },
  cardDesc: {
    fontSize: 14,
    color: "#4A5568",
    lineHeight: 22,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  members: {
    fontSize: 13,
    fontWeight: "700",
    color: "#667EEA",
  },
  openText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#16A34A",
  },
});
