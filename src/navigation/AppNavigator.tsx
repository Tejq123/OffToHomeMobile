import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { FindRideScreen } from '../screens/FindRideScreen';
import { OfferRideScreen } from '../screens/OfferRideScreen';
import { TripsScreen } from '../screens/TripsScreen';
import { WalletScreen } from '../screens/WalletScreen';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

export const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.slate400,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.slate200,
          paddingBottom: 6,
          paddingTop: 6,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
        },
      }}>
      <Tab.Screen
        name="Find"
        component={FindRideScreen}
        options={{
          tabBarLabel: 'Find Ride',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 18, color }}>🔍</Text>,
        }}
      />
      <Tab.Screen
        name="Offer"
        component={OfferRideScreen}
        options={{
          tabBarLabel: 'Offer Ride',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 18, color }}>➕</Text>,
        }}
      />
      <Tab.Screen
        name="Trips"
        component={TripsScreen}
        options={{
          tabBarLabel: 'My Trips',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 18, color }}>🚗</Text>,
        }}
      />
      <Tab.Screen
        name="Wallet"
        component={WalletScreen}
        options={{
          tabBarLabel: 'Wallet',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 18, color }}>👛</Text>,
        }}
      />
    </Tab.Navigator>
  );
};
