import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { navigationRef } from './src/navigation/navigationServices';
import { RootStackNavigation, SCREENS } from './src/commons/types';
import BottomTabNavigation from './src/screens/BottomTabNavigation';
import ProfileScreen from './src/screens/ProfileScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import OtpScreen from './src/screens/OtpScreen';
import { RideProvider } from './src/context/RideContext';
import { ThemeProvider } from './src/context/ThemeContext';

const Stack = createNativeStackNavigator<RootStackNavigation>();
const AppNavigationContainer = NavigationContainer as React.ComponentType<any>;
const StackNavigator = Stack.Navigator as React.ComponentType<any>;
const StackScreen = Stack.Screen as React.ComponentType<any>;

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <ThemeProvider>
        <RideProvider>
          <AppNavigationContainer ref={navigationRef}>
            <StackNavigator
              screenOptions={{
                headerShown: false,
              }}
              initialRouteName={SCREENS.LOGIN}>
              <StackScreen name={SCREENS.LOGIN} component={LoginScreen} />
              <StackScreen
                name={SCREENS.REGISTER}
                component={RegisterScreen}
              />
              <StackScreen name={SCREENS.OTP} component={OtpScreen} />
              <StackScreen
                name={SCREENS.DASHBOARD}
                component={BottomTabNavigation}
              />
              <StackScreen
                name={SCREENS.PROFILE}
                component={ProfileScreen}
              />
            </StackNavigator>
          </AppNavigationContainer>
        </RideProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

export default App;
