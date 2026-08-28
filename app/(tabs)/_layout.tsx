import { Ionicons } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';

import { colors } from '@/constants/theme';
import { fontFamily } from '@/constants/fonts';
import { useAuth } from '@/context/AuthContext';

export default function TabLayout() {
  const { user, ready } = useAuth();

  if (!ready) return null;
  if (!user) return <Redirect href="/login" />;

  return (
    <Tabs
      initialRouteName="saved"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.amber,
        tabBarInactiveTintColor: '#A3A3A3',
        tabBarStyle: {
          backgroundColor: colors.black,
          borderTopColor: '#3A3A3A',
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontWeight: '800',
          fontSize: 10,
          fontFamily,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: 'My Commute',
          tabBarIcon: ({ color, size }) => <Ionicons name="arrow-forward" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          tabBarIcon: ({ color, size }) => <Ionicons name="map" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color, size }) => <Ionicons name="search" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="menu"
        options={{
          title: 'Menu',
          tabBarIcon: ({ color, size }) => <Ionicons name="menu" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          href: null,
          title: 'About',
        }}
      />
    </Tabs>
  );
}
