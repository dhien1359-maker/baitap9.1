import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Giả định bạn đã có các Navigator
import AuthStack from './AuthStack'; // Chứa màn hình Login
import MainTab from './MainTab';     // Chứa màn Explorer & Account

const Stack = createStackNavigator();

const AppNav = () => {
  const [userToken, setUserToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      const token = await AsyncStorage.getItem('userToken');
      setUserToken(token);
      setIsLoading(false);
    };
    loadToken();
  }, []);

  if (isLoading) {
    return null; // Hoặc một loading screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName={userToken ? 'Main' : 'Auth'}
      >
        <Stack.Screen name="Auth" component={AuthStack} />
        <Stack.Screen name="Main" component={MainTab} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNav;