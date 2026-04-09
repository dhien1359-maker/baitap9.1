import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = () => {
  const navigation = useNavigation();

  const handleLogout = async () => {
    await AsyncStorage.removeItem('userToken');
    navigation.reset({
      index: 0,
      routes: [{ name: 'AuthStack' }],
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header} />
      <View style={styles.avatar} />
      <Text style={styles.name}>Hung Nguyen</Text>
      <Text style={styles.subtitle}>Mobile developer</Text>
      <Text style={styles.description}>I have some experience in native mobile app development and now I am learning React Native.</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('EditProfile')}>
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleLogout}>
        <Text style={[styles.buttonText, styles.logoutText]}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 80, backgroundColor: '#fff' },
  header: { position: 'absolute', top: 0, left: 0, right: 0, height: 200, backgroundColor: '#00BFFF' },
  avatar: { width: 120, height: 120, borderRadius: 70, backgroundColor: '#fff', marginTop: 50, borderWidth: 4, borderColor: '#00BFFF' },
  name: { fontSize: 22, fontWeight: 'bold', marginTop: 20 },
  subtitle: { color: '#00BFFF', marginBottom: 10 },
  description: { textAlign: 'center', paddingHorizontal: 25, color: 'gray', marginBottom: 30 },
  button: { width: '80%', backgroundColor: '#FFA500', padding: 14, borderRadius: 10, marginBottom: 15 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  logoutButton: { backgroundColor: '#DD4B39' },
  logoutText: { color: '#fff' },
});