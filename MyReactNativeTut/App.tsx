//import { StatusBar } from 'expo-status-bar';
import { View, Text, TextInput, Button, Image, StyleSheet } from 'react-native';
import { Picker } from "@react-native-picker/picker";

export default function App() {
  return (
    <View style={styles.container}>
      {/* Placeholder logo image */}
      <Image
        source={require('./img/logo.png')}
        style={styles.logo}
      />

      {/* Name input */}
      <Text style={styles.label}>Please Enter your name:</Text>
      <TextInput style={styles.input} placeholder="Enter Name"/>

      {/* Surname input */}
      <Text style={styles.label}>Please Enter your surname:</Text>
      <TextInput style={styles.input} placeholder="Enter Surname"/>

      {/* Student Number age */}
      <Text style={styles.label}>Enter your age:</Text>
      <TextInput style={styles.input} placeholder="Enter Age" keyboardType="numeric"/>

      {/* Major picker */}
      <Text style={styles.label}>Select Major:</Text>
      <Picker style={styles.picker}>
        <Picker.Item label="Select your major" value="" />
        <Picker.Item label="Computer Science" value="cs" />
        <Picker.Item label="Information Technology" value="it" />
        <Picker.Item label="Business Administration" value="ba" />
        <Picker.Item label="Engineering" value="eng" />
      </Picker>

      {/* Add button */}
      <Button title="Add" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  logo: {
    width: 500,
    height: 150,
    alignSelf: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  picker: {
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ccc",
  },
});
