import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SignInScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    await AsyncStorage.setItem('userToken', 'secret-token-123');
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainStack' }],
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>
      <Text style={styles.label}>Email ID</Text>
      <TextInput style={styles.input} placeholder="Enter your email here!" value={email} onChangeText={setEmail} />
      <Text style={styles.label}>Password</Text>
      <TextInput style={styles.input} placeholder="Enter your password here!" secureTextEntry value={password} onChangeText={setPassword} />
      <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={styles.forgot}>Forgot password?</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.signInBtn} onPress={handleLogin}>
        <Text style={styles.signText}>Sign In</Text>
      </TouchableOpacity>
      <Text style={styles.orText}>Or sign in with</Text>
      <TouchableOpacity style={styles.googleBtn}>
        <Ionicons name="logo-google" size={20} color="#DB4437" />
        <Text style={styles.googleText}>Google</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.facebookBtn}>
        <Ionicons name="logo-facebook" size={20} color="white" />
        <Text style={styles.facebookText}>Facebook</Text>
      </TouchableOpacity>
      <View style={styles.signupRow}>
        <Text>Not yet a member? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.signup}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  label: { fontWeight: '600', marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 15 },
  forgot: { textAlign: 'right', color: '#FFA500', marginBottom: 20 },
  signInBtn: { backgroundColor: '#FFA500', padding: 15, borderRadius: 8, marginBottom: 20 },
  signText: { color: 'white', textAlign: 'center', fontWeight: 'bold' },
  orText: { textAlign: 'center', marginBottom: 20, color: 'gray' },
  googleBtn: { flexDirection: 'row', borderWidth: 1, borderColor: '#ddd', padding: 15, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  googleText: { marginLeft: 10, fontWeight: 'bold' },
  facebookBtn: { flexDirection: 'row', backgroundColor: '#1877F2', padding: 15, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  facebookText: { marginLeft: 10, color: 'white', fontWeight: 'bold' },
  signupRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 10 },
  signup: { color: '#FFA500', fontWeight: 'bold' },
});