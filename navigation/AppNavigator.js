import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Home from '../screens/Home';
import Comments from '../screens/Comments';

const Tab = createBottomTabNavigator();

function BlankScreen({ name }) {
  return (
    <View style={styles.blankContainer}>
      <Text style={styles.blankText}>{name} Screen</Text>
    </View>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,
      }}
    >
      {/* HOME */}
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="home" size={22} color={focused ? '#fff' : '#aaa'} />
          ),
        }}
      />

      {/* DISCOVER */}
      <Tab.Screen
        name="Discover"
        children={() => <BlankScreen name="Discover" />}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="search" size={22} color={focused ? '#fff' : '#aaa'} />
          ),
        }}
      />

      {/* ADD */}
      <Tab.Screen
        name="Add"
        component={Home}
        options={{
          tabBarLabel: '',
          tabBarIcon: () => (
            <View style={styles.addBtn}>
              <Text style={styles.plus}>+</Text>
            </View>
          ),
        }}
      />

      {/* COMMENTS (CHÍNH) */}
      <Tab.Screen
        name="Comments"
        component={Comments}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="chatbubble"
              size={22}
              color={focused ? '#fff' : '#aaa'}
            />
          ),
        }}
      />

      {/* ME */}
      <Tab.Screen
        name="Me"
        children={() => <BlankScreen name="Me" />}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="person" size={22} color={focused ? '#fff' : '#aaa'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#000',
    height: 65,
  },

  label: {
    fontSize: 10,
    color: '#aaa',
  },

  addBtn: {
    width: 45,
    height: 30,
    backgroundColor: '#fff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  plus: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },

  blankContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },

  blankText: {
    color: '#fff',
    fontSize: 24,
  },
});