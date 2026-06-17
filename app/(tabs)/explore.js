// app/(tabs)/explore.js
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function ExploreScreen() {
  const [callStatus, setCallStatus] = useState('Connecting to AI Assistant...');
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(true);
  
  // Animation setup for the premium dynamic pulse ripples
  const pulseAnim = new Animated.Value(1);

  useEffect(() => {
    // Continuous bouncing breath wave effect for AI aura
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.25,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        })
      ])
    ).start();

    // Simulating intelligent agent pickup states
    const timer1 = setTimeout(() => setCallStatus('AI Agent: "Hello! I am verifying your Maldives luxury stay..."'), 2500);
    const timer2 = setTimeout(() => setCallStatus('AI Agent: "Room addition confirmed. Your total billing is authorized ✅"'), 6500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <SafeAreaView style={styles.darkContainer}>
      
      {/* Top Info Bar */}
      <View style={styles.topMeta}>
        <Text style={styles.secureBadge}>‹› SECURE AI VERIFICATION CHANNEL</Text>
      </View>

      {/* Main Calling Content Frame */}
      <View style={styles.avatarMainFrame}>
        
        {/* Animated Ripples Aura */}
        <Animated.View style={[styles.pulseWaveCircle, { transform: [{ scale: pulseAnim }] }]} />
        <View style={styles.coreAIAvatar}>
          <Ionicons name="mic-sharpen" size={42} color="#1FB2E3" />
        </View>

        <Text style={styles.callerBrandName}>Smart Concierge AI</Text>
        <Text style={styles.liveTerminalStatus}>{callStatus}</Text>
      </View>

      {/* Interactive Control Keypad Grids */}
      <View style={styles.keypadControlGrid}>
        
        <View style={styles.controlRow}>
          {/* Mute Button */}
          <TouchableOpacity 
            style={[styles.controlCircleBtn, isMuted && styles.activeControlBtn]} 
            onPress={() => setIsMuted(!isMuted)}
          >
            <Ionicons name={isMuted ? "mic-off" : "mic"} size={22} color={isMuted ? "#1A2B32" : "#FFFFFF"} />
            <Text style={styles.btnSubLabelTextText}>Mute</Text>
          </TouchableOpacity>

          {/* Keypad Placeholder */}
          <TouchableOpacity style={styles.controlCircleBtn}>
            <Ionicons name="keypad" size={22} color="#FFFFFF" />
            <Text style={styles.btnSubLabelTextText}>Keypad</Text>
          </TouchableOpacity>

          {/* Speaker Button */}
          <TouchableOpacity 
            style={[styles.controlCircleBtn, isSpeaker && styles.activeControlBtn]} 
            onPress={() => setIsSpeaker(!isSpeaker)}
          >
            <Ionicons name={isSpeaker ? "volume-high" : "volume-low"} size={22} color={isSpeaker ? "#1A2B32" : "#FFFFFF"} />
            <Text style={styles.btnSubLabelTextText}>Speaker</Text>
          </TouchableOpacity>
        </View>

        {/* Hangup Trigger Row */}
        <View style={[styles.controlRow, { marginTop: 40 }]}>
          <TouchableOpacity 
            style={styles.hangUpRedButton} 
            onPress={() => router.replace('/(tabs)/index')} // Gracefully routing back to explore more hotels
          >
            <Ionicons name="call" size={26} color="#FFFFFF" style={{ transform: [{ rotate: '135deg' }] }} />
          </TouchableOpacity>
        </View>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  darkContainer: { flex: 1, backgroundColor: '#0D171A', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 40 },
  topMeta: { marginTop: 10, paddingHorizontal: 16, paddingVertical: 6, backgroundColor: 'rgba(31, 178, 227, 0.1)', borderRadius: 20 },
  secureBadge: { color: '#1FB2E3', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  avatarMainFrame: { alignItems: 'center', justifyContent: 'center', flex: 1, width: '100%', paddingHorizontal: 30 },
  pulseWaveCircle: { width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(31, 178, 227, 0.15)', position: 'absolute', zIndex: 1 },
  coreAIAvatar: { width: 110, height: 110, borderRadius: 55, backgroundColor: '#1A2B32', justifyContent: 'center', alignItems: 'center', zIndex: 2, borderWidth: 2, borderColor: '#1FB2E3', shadowColor: '#1FB2E3', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.6, shadowRadius: 15 },
  callerBrandName: { color: '#FFFFFF', fontSize: 24, fontWeight: '700', marginTop: 30 },
  liveTerminalStatus: { color: '#7D8E95', fontSize: 14, marginTop: 12, textAlign: 'center', minHeight: 40, paddingHorizontal: 10, lineHeight: 20, fontWeight: '500' },
  keypadControlGrid: { width: '100%', paddingHorizontal: 40, marginBottom: 20, alignItems: 'center' },
  controlRow: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', maxWidth: 320 },
  controlCircleBtn: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.08)', justifyContent: 'center', alignItems: 'center' },
  activeControlBtn: { backgroundColor: '#1FB2E3' },
  btnSubLabelTextText: { color: '#7D8E95', fontSize: 11, marginTop: 8, position: 'absolute', bottom: -22, fontWeight: '500' },
  hangUpRedButton: { width: 68, height: 68, borderRadius: 34, backgroundColor: '#FF453A', justifyContent: 'center', alignItems: 'center', shadowColor: '#FF453A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }
});