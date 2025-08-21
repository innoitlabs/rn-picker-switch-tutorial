### Step 1: Project Setup

First, create a new Expo project using a blank template.

```bash
npx create-expo-app rn-picker-switch-tutorial --template blank
cd rn-picker-switch-tutorial
```

### Step 2: Install Dependencies

Next, install the `@react-native-picker/picker` library.

```bash
npx expo install @react-native-picker/picker
```

### Step 3: Full Example Code (`App.js`)

Here is the full code for the `App.js` file.

```javascript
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
```

### Step 4: Explanation of Key Parts

*   **`useState`**: We use the `useState` hook to manage the state of both the `Picker` and the `Switch`.
    *   `selectedFruit`: Stores the currently selected value from the `Picker`.
    *   `isDarkMode`: Stores the boolean value of the `Switch` (true for ON, false for OFF).
*   **`Picker`**: This component provides a dropdown menu of options.
    *   `selectedValue`: This prop is bound to the `selectedFruit` state variable to control the selected item.
    *   `onValueChange`: This function is called when a new item is selected, and we use it to update the `selectedFruit` state.
    *   `Picker.Item`: Each item in the dropdown is a `Picker.Item` component with a `label` and a `value`.
*   **`Switch`**: This is a simple toggle component.
    *   `value`: This prop is bound to the `isDarkMode` state variable to control the switch's on/off state.
    *   `onValueChange`: This function is called when the switch is toggled, and we use it to update the `isDarkMode` state.
    *   `trackColor` and `thumbColor`: These props are used to style the switch.

### Step 5: Teaching Notes + Practice Task

**What is the Picker Used For?**

The `Picker` component is used for selecting a single value from a list of options. It's the mobile equivalent of a dropdown menu or a `<select>` tag in HTML.

**How the Switch Works**

The `Switch` component is a boolean toggle that is either on (true) or off (false). It's commonly used for settings and preferences.

**Controlled Components**

Both the `Picker` and the `Switch` are examples of "controlled components." This means that their values are controlled by the component's state. When the user interacts with the component, we update the state, which in turn updates the component's value.

**Common Mistakes**

*   **Forgetting `selectedValue` for Picker**: If you don't set the `selectedValue` prop, the `Picker` won't show the currently selected item.
*   **Not Binding `value` to Switch**: If you don't bind the `value` prop to a state variable, the `Switch` won't reflect the current state.
*   **Incorrect `onValueChange` Handler**: Make sure the `onValueChange` handler correctly updates the state.

**Practice Task**

Add another `Picker` for choosing a favorite color and another `Switch` for enabling/disabling notifications.

1.  Add a new state variable for the selected color.
2.  Add a new `<Picker>` component with a list of colors.
3.  Add a new state variable for the notifications switch.
4.  Add a new `<Switch>` component for notifications.
5.  Display the selected color and the notification status on the screen.