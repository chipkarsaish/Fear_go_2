import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FocusModeBanner({
  title = "Focus Mode Enabled",
  subtitle = "Leaving the app will disconnect you from the session."
}) {
  return (
    <View style={styles.bannerContainer}>
      <Ionicons name="lock-closed" size={24} color="#fff" />
      <View style={{ marginLeft: 12, flex: 1 }}>
        <Text style={styles.bannerTitle}>{title}</Text>
        <Text style={styles.bannerSub}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20
  },
  bannerTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4
  },
  bannerSub: {
    color: '#9ca3af',
    fontSize: 13
  }
});
