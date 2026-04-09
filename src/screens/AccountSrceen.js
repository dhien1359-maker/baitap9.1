import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AccountScreen = () => {
  const navigation = useNavigation();

  const handleLogout = async () => {
    await AsyncStorage.removeItem('userToken');
    navigation.replace('Auth');
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: '100%', height: 200, backgroundColor: '#00BFFF' }} />
      <Text style={{ fontSize: 20, marginTop: 20 }}>Administrator</Text>
      <Text style={{ color: '#00BFFF' }}>Mobile developer</Text>

      <TouchableOpacity 
        onPress={handleLogout} // Kích hoạt đăng xuất
        style={{ backgroundColor: '#FFA500', padding: 10, marginTop: 30, width: 100 }}
      >
        <Text style={{ color: '#fff', textAlign: 'center' }}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};
export default AccountScreen;