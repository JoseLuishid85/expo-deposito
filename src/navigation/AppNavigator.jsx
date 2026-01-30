import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';

import { colors } from '../theme/colors';

// Screens
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import InventoryScreen from '../screens/InventoryScreen';
import ProductEntryScreen from '../screens/ProductEntryScreen';
import ProductOutputScreen from '../screens/ProductOutputScreen';
import ReportsScreen from '../screens/ReportsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarIconStyle: styles.tabBarIcon,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Dashboard':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Inventario':
              iconName = focused ? 'cube' : 'cube-outline';
              break;
            case 'Entradas':
              iconName = focused ? 'arrow-down-circle' : 'arrow-down-circle-outline';
              break;
            case 'Salidas':
              iconName = focused ? 'arrow-up-circle' : 'arrow-up-circle-outline';
              break;
            case 'Reportes':
              iconName = focused ? 'bar-chart' : 'bar-chart-outline';
              break;
            default:
              iconName = 'ellipse';
          }

          return (
            <View style={focused ? styles.activeIconContainer : null}>
              <Ionicons name={iconName} size={22} color={color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ tabBarLabel: 'Inicio' }}
      />
      <Tab.Screen
        name="Inventario"
        component={InventoryScreen}
        options={{ tabBarLabel: 'Inventario' }}
      />
      <Tab.Screen
        name="Entradas"
        component={ProductEntryScreen}
        options={{ tabBarLabel: 'Entradas' }}
      />
      <Tab.Screen
        name="Salidas"
        component={ProductOutputScreen}
        options={{ tabBarLabel: 'Salidas' }}
      />
      <Tab.Screen
        name="Reportes"
        component={ReportsScreen}
        options={{ tabBarLabel: 'Reportes' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.white,
    borderTopWidth: 0,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    height: 65,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  tabBarIcon: {
    marginTop: 2,
  },
  activeIconContainer: {
    backgroundColor: colors.accent,
    borderRadius: 10,
    padding: 6,
    marginTop: -3,
  },
});
