// app/login.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { router } from 'expo-router';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  // Simulated Production Auth Request (Ready for Firebase / Supabase)
  const handleAuthAction = () => {
    if (!email || !password) {
      Alert.alert("Validation Error", "Please fill in all input fields.");
      return;
    }
    if (!email.includes('@')) {
      Alert.alert("Invalid Email", "Please enter a valid email architecture.");
      return;
    }

    setLoading(true);

    // Simulating safe database response tokens
    setTimeout(() => {
      setLoading(false);
      if (isSignUp) {
        Alert.alert("Account Created", "Welcome to Luxury Concierge! Your profile state is now secure.", [
          { text: "Enter App", onPress: () => router.replace('/(tabs)') }
        ]);
      } else {
        // Direct routing into the tabs group upon success
        router.replace('/(tabs)');
      }
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.outerWrapper}>
      <View style={styles.brandContainer}>
        <View style={styles.logoBadge}>
          <Ionicons name="business" size={32} color="#FFFFFF" />
        </View>
        <Text style={styles.mainTitle}>Luxury Stay</Text>
        <Text style={styles.subTitle}>Secure Token-Based Authentication</Text>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formHeader}>{isSignUp ? "Create Secure Profile" : "Secure Account Access"}</Text>
        
        {/* Email Input row */}
        <View style={styles.inputWrapper}>
          <Ionicons name="mail-outline" size={18} color={Colors.textMuted} style={styles.inputIcon} />
          <TextInput 
            placeholder="User Email Address" 
            placeholderTextColor={Colors.textMuted}
            style={styles.inputField}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        {/* Password Input row */}
        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={18} color={Colors.textMuted} style={styles.inputIcon} />
          <TextInput 
            placeholder="Secure Password" 
            placeholderTextColor={Colors.textMuted}
            style={styles.inputField}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!passwordVisible}
            autoCapitalize="none"
          />
          <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
            <Ionicons name={passwordVisible ? "eye-off-outline" : "eye-outline"} size={18} color={Colors.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Main Action Button */}
        <TouchableOpacity style={styles.primaryAuthBtn} onPress={handleAuthAction} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.authBtnText}>{isSignUp ? "Register & Secure" : "Authenticate Session"}</Text>
          )}
        </TouchableOpacity>

        {/* OAuth Dividers */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>SECURE SOCIAL INTEGRATION</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social Authentication Grid buttons */}
        <View style={styles.oauthRow}>
          <TouchableOpacity style={styles.oauthBtn} onPress={() => Alert.alert("OAuth API Trigger", "Launching Google Sign-In secure payload...")}>
            <Ionicons name="logo-google" size={18} color={Colors.textPrimary} />
            <Text style={styles.oauthBtnTxt}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.oauthBtn} onPress={() => Alert.alert("OAuth API Trigger", "Launching Apple Sign-In cryptography verification...")}>
            <Ionicons name="logo-apple" size={18} color={Colors.textPrimary} />
            <Text style={styles.oauthBtnTxt}>Apple ID</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Auth Toggle footer switch */}
      <TouchableOpacity style={styles.toggleFooter} onPress={() => setIsSignUp(!isSignUp)}>
        <Text style={styles.toggleFooterText}>
          {isSignUp ? "Already have an authenticated key? " : "New client deployment? "}
          <Text style={styles.toggleActionText}>{isSignUp ? "Sign In" : "Register Profile"}</Text>
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  outerWrapper: { flex: 1, backgroundColor: Colors.background, justifyContent: 'center', paddingHorizontal: 25 },
  brandContainer: { alignItems: 'center', marginBottom: 35 },
  logoBadge: { width: 60, height: 60, borderRadius: 16, backgroundColor: Colors.primaryBlue, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  mainTitle: { color: Colors.textPrimary, fontSize: 24, fontWeight: '800' },
  subTitle: { color: Colors.textMuted, fontSize: 11, fontWeight: '600', marginTop: 4, letterSpacing: 0.5 },
  formCard: { backgroundColor: Colors.surface, padding: 20, borderRadius: 24, borderWidth: 1, borderColor: Colors.border, elevation: 2 },
  formHeader: { color: Colors.textPrimary, fontSize: 15, fontWeight: '700', marginBottom: 18, textAlign: 'center' },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.background, borderWidth: 1, borderColor: Colors.border, borderRadius: 12, paddingHorizontal: 12, height: 48, marginBottom: 14 },
  inputIcon: { marginRight: 10 },
  inputField: { flex: 1, color: Colors.textPrimary, fontSize: 13, height: '100%' },
  primaryAuthBtn: { backgroundColor: Colors.primaryBlue, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 5 },
  authBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  dividerText: { color: Colors.textMuted, fontSize: 9, fontWeight: '700', paddingHorizontal: 10, letterSpacing: 1 },
  oauthRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  oauthBtn: { flex: 1, flexDirection: 'row', height: 44, borderRadius: 12, backgroundColor: Colors.background, borderWidth: 1, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center', gap: 6 },
  oauthBtnTxt: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600' },
  toggleFooter: { marginTop: 25, alignItems: 'center' },
  toggleFooterText: { color: Colors.textMuted, fontSize: 12, fontWeight: '500' },
  toggleActionText: { color: Colors.primaryBlue, fontWeight: '700' }
});