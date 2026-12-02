import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, TouchableOpacity } from 'react-native';
import { TabParamList } from '../commons/types';
import { FindRideScreen } from './FindRideScreen';
import { OfferRideScreen } from './OfferRideScreen';
import { TripsScreen } from './TripsScreen';
import { WalletScreen } from './WalletScreen';
import { ProfileScreen } from './ProfileScreen';

const Tab = createBottomTabNavigator<TabParamList>();
const TabNavigator = Tab.Navigator as React.ComponentType<any>;
const TabScreen = Tab.Screen as React.ComponentType<any>;

const tabIcons: Record<string, { label: string; icon: string }> = {
  Find: { label: 'Find Ride', icon: '🔍' },
  Offer: { label: 'Offer Ride', icon: '➕' },
  Trips: { label: 'My Trips', icon: '🚗' },
  Wallet: { label: 'Wallet', icon: '👛' },
  Profile: { label: 'Profile', icon: '👤' },
};

const CustomTabBar = ({ state, descriptors, navigation }: any) => {
  return (
    <View className="flex-row bg-white border-t border-slate-200 py-2 px-1 justify-around items-center h-16 shadow-lg">
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;
        const iconInfo = tabIcons[route.name] || { label: route.name, icon: '•' };

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            className={`flex-1 items-center justify-center py-1 rounded-xl ${isFocused ? 'bg-emerald-50' : ''}`}
            activeOpacity={0.7}>
            <Text className="text-base">{iconInfo.icon}</Text>
            <Text
              className={`text-[10px] mt-0.5 ${
                isFocused ? 'font-black text-emerald-700' : 'font-semibold text-slate-400'
              }`}>
              {iconInfo.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export const BottomTabNavigation: React.FC = () => {
  return (
    <TabNavigator
      screenOptions={{ headerShown: false }}
      tabBar={(props: any) => <CustomTabBar {...props} />}>
      <TabScreen name="Find" component={FindRideScreen} />
      <TabScreen name="Offer" component={OfferRideScreen} />
      <TabScreen name="Trips" component={TripsScreen} />
      <TabScreen name="Wallet" component={WalletScreen} />
      <TabScreen name="Profile" component={ProfileScreen} />
    </TabNavigator>
  );
};

export default BottomTabNavigation;
