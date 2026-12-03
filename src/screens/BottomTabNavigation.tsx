import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../context/ThemeContext';
import { TabParamList } from '../commons/types';
import { FindRideScreen } from './FindRideScreen';
import { OfferRideScreen } from './OfferRideScreen';
import { TripsScreen } from './TripsScreen';
import { WalletScreen } from './WalletScreen';
import { ProfileScreen } from './ProfileScreen';

const Tab = createBottomTabNavigator<TabParamList>();
const TabNavigator = Tab.Navigator as React.ComponentType<any>;
const TabScreen = Tab.Screen as React.ComponentType<any>;

const tabMeta: Record<
  string,
  { label: string; icon: string; activeIcon: string }
> = {
  Find: { label: 'Find Ride', icon: 'search-outline', activeIcon: 'search' },
  Offer: {
    label: 'Offer Ride',
    icon: 'add-circle-outline',
    activeIcon: 'add-circle',
  },
  Trips: { label: 'My Trips', icon: 'car-outline', activeIcon: 'car' },
  Wallet: { label: 'Wallet', icon: 'wallet-outline', activeIcon: 'wallet' },
  Profile: { label: 'Profile', icon: 'person-outline', activeIcon: 'person' },
};

const CustomTabBar = ({ state, navigation }: any) => {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.tabBar,
        { paddingBottom: Math.max(insets.bottom, 6), height: 60 + Math.max(insets.bottom - 6, 0) },
      ]}>
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;
        const meta = tabMeta[route.name] || {
          label: route.name,
          icon: 'ellipse-outline',
          activeIcon: 'ellipse',
        };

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
            style={styles.tabItem}
            activeOpacity={0.7}>
            <Ionicons
              name={isFocused ? meta.activeIcon : meta.icon}
              size={22}
              color={isFocused ? theme.primary : '#334155'}
            />
            <Text
              style={[
                styles.tabLabel,
                isFocused
                  ? [styles.tabLabelActive, { color: theme.primary }]
                  : styles.tabLabelInactive,
              ]}>
              {meta.label}
            </Text>
            {isFocused && (
              <View
                style={[
                  styles.activeIndicator,
                  { backgroundColor: theme.primary },
                ]}
              />
            )}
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

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 6,
    paddingHorizontal: 6,
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    position: 'relative',
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 2,
  },
  tabLabelActive: {
    fontWeight: '700',
    color: '#1D6CE0',
  },
  tabLabelInactive: {
    fontWeight: '500',
    color: '#334155',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: 48,
    height: 2.5,
    borderRadius: 2,
    backgroundColor: '#1D6CE0',
  },
});

export default BottomTabNavigation;
