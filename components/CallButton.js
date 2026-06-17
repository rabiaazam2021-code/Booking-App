// components/CallButton.js
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 

export default function CallButton({ iconName, label, isActive, isRed, onPress }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.button,
          isActive && styles.activeButton,
          isRed && styles.redButton,
        ]}
      >
        <Ionicons 
          name={iconName} 
          size={24} 
          color={isActive || isRed ? '#FFFFFF' : '#E5E5EA'} 
        />
      </TouchableOpacity>
      {label && <Text style={styles.label}>{label}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '30%', 
    marginBottom: 20,
  },
  button: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1C1C1E', 
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeButton: {
    backgroundColor: '#007AFF', 
  },
  redButton: {
    backgroundColor: '#FF3B30', 
  },
  label: {
    color: '#8E8E93',
    fontSize: 12,
    marginTop: 8,
    fontWeight: '400',
    textTransform: 'capitalize'
  },
});