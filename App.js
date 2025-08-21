// App.js
import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function App() {
  // State for the selected fruit
  const [selectedFruit, setSelectedFruit] = useState('Apple');
  // State for the dark mode switch
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <View style={[styles.container, isDarkMode && styles.darkModeContainer]}>
      {/* Picker for selecting a fruit */}
      <Text style={[styles.label, isDarkMode && styles.darkModeText]}>
        Select your favorite fruit:
      </Text>
      <Picker
        selectedValue={selectedFruit}
        style={[styles.picker, isDarkMode && styles.darkModePicker]}
        onValueChange={(itemValue) => setSelectedFruit(itemValue)}
      >
        <Picker.Item label="Apple" value="Apple" />
        <Picker.Item label="Banana" value="Banana" />
        <Picker.Item label="Orange" value="Orange" />
      </Picker>
      <Text style={[styles.selectedValue, isDarkMode && styles.darkModeText]}>
        Selected: {selectedFruit}
      </Text>

      {/* Switch for toggling dark mode */}
      <View style={styles.switchContainer}>
        <Text style={[styles.label, isDarkMode && styles.darkModeText]}>Dark Mode</Text>
        <Switch
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={isDarkMode ? '#f5dd4b' : '#f4f3f4'}
          onValueChange={setIsDarkMode}
          value={isDarkMode}
        />
      </View>
      <Text style={[styles.selectedValue, isDarkMode && styles.darkModeText]}>
        Dark Mode is {isDarkMode ? 'ON' : 'OFF'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  darkModeContainer: {
    backgroundColor: '#333',
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  darkModeText: {
    color: '#fff',
  },
  picker: {
    height: 50,
    width: '100%',
    marginBottom: 20,
  },
  darkModePicker: {
    backgroundColor: '#555',
    color: '#fff',
  },
  selectedValue: {
    fontSize: 16,
    marginBottom: 40,
    textAlign: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
});