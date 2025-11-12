import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [appName, setAppName] = useState('Instagram'); // This will be dynamic later

  const handleApprove = () => {
    Alert.alert('Approved', `Opening ${appName}...`, [
      { text: 'OK', onPress: () => console.log('App approved') }
    ]);
    // In production, this would open the actual app
  };

  const handleBlock = () => {
    Alert.alert('Blocked', 'Good job staying focused!', [
      { text: 'OK', onPress: () => console.log('App blocked') }
    ]);
    // In production, this would close the intervention screen
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.content}>
        <Text style={styles.title}>Time for a mindful pause</Text>
        <Text style={styles.subtitle}>You're about to open {appName}</Text>
        <Text style={styles.question}>Do you really need to use it right now?</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.button, styles.approveButton]} onPress={handleApprove}>
            <Text style={styles.buttonText}>Yes, Continue</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.blockButton]} onPress={handleBlock}>
            <Text style={styles.buttonText}>No, Stay Focused</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 30,
    alignItems: 'center',
    width: '90%',
    maxWidth: 400,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#34495e',
    marginBottom: 10,
    textAlign: 'center',
  },
  question: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  approveButton: {
    backgroundColor: '#3498db',
  },
  blockButton: {
    backgroundColor: '#27ae60',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});
