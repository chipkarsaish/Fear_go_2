import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Modal, TouchableOpacity, AppState, BackHandler } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import NeumorphicView from './NeumorphicView';

export default function SessionLockManager({ onViolation, isStrict = true }) {
  const [hasViolated, setHasViolated] = useState(false);
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    // 1. Block Hardware Back Button
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      // Return true to prevent default back navigation
      return true;
    });

    // 2. AppState Monitoring
    const subscription = AppState.addEventListener('change', nextAppState => {
      // Trigger violation if app goes to background / inactive
      if (
        isStrict &&
        appState.current.match(/active/) &&
        (nextAppState === 'inactive' || nextAppState === 'background')
      ) {
        setHasViolated(true);
      }
      appState.current = nextAppState;
    });

    return () => {
      backHandler.remove();
      subscription.remove();
    };
  }, [isStrict]);

  return (
    <Modal visible={hasViolated} transparent={true} animationType="fade" statusBarTranslucent>
      <View style={styles.modalOverlay}>
        <NeumorphicView style={styles.violationCard}>
          <View style={styles.violationIconBox}>
            <Ionicons name="warning" size={48} color="#FF5C5C" />
          </View>
          <Text style={styles.violationTitle}>Session Disconnected</Text>
          <Text style={styles.violationMessage}>
            You left the FearGo session.{"\n"}
            To maintain participation integrity, leaving the session is not allowed.
          </Text>
          
          <TouchableOpacity
            style={{ width: '100%', marginTop: 24 }}
            onPress={() => {
              setHasViolated(false);
              onViolation();
            }}
            activeOpacity={0.8}
          >
            <NeumorphicView style={styles.violationButton}>
              <Text style={styles.violationButtonText}>OK</Text>
            </NeumorphicView>
          </TouchableOpacity>
        </NeumorphicView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  violationCard: { width: '100%', maxWidth: 400, backgroundColor: '#e0e5ec', padding: 32, borderRadius: 28, alignItems: 'center' },
  violationIconBox: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#ffebee', alignItems: 'center', justifyContent: 'center', marginVertical: 12 },
  violationTitle: { fontSize: 24, fontWeight: 'bold', color: '#2f3542', marginBottom: 12, textAlign: 'center' },
  violationMessage: { fontSize: 15, color: '#4b5563', textAlign: 'center', lineHeight: 22, fontWeight: '500' },
  violationButton: { paddingVertical: 14, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF5C5C' },
  violationButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
});
