import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#858585',
        tabBarStyle: {
          backgroundColor: '#050505',
          borderTopColor: '#242424',
          borderTopWidth: 1,
          height: 76,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '800',
          marginTop: 1,
        },
        tabBarItemStyle: {
          borderRadius: 8,
        },
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Trang chu',
          tabBarIcon: ({ color }) => <MaterialIcons size={26} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Moi & hot',
          tabBarIcon: ({ color }) => <MaterialIcons size={25} name="local-fire-department" color={color} />,
        }}
      />
      <Tabs.Screen
        name="my-list"
        options={{
          title: 'Cua toi',
          tabBarIcon: ({ color }) => <MaterialIcons size={24} name="playlist-add-check" color={color} />,
        }}
      />
      <Tabs.Screen
        name="downloads"
        options={{
          title: 'Tai xuong',
          tabBarIcon: ({ color }) => <MaterialIcons size={24} name="file-download" color={color} />,
        }}
      />
    </Tabs>
  );
}
