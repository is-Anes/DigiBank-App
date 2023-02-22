import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

//  Home Screens
import cardHome from './src/screens/homeCard';
import PhysicalOrder from './src/screens/PhysicalOrder'
import VirtualOrder from './src/screens/virtualCard'
import delivery from './src/screens/deliveryScreen'
import deliveryAddress from './src/screens/deliveryAddress'
import cardSettings from './src/screens/Settings'
import securityScreen from './src/screens/securityScreen'


export const AppStack = [
  { name: 'PhysicalOrder', component: PhysicalOrder },
  { name: 'VirtualOrder', component: VirtualOrder },
  { name: 'delivery', component: delivery },
  { name: 'deliveryAddress', component: deliveryAddress },
  { name: 'cardSettings', component: cardSettings },
  { name: 'securityScreen', component: securityScreen },
];

const tabStack = createStackNavigator();

export function tabsStack() {
  return (
    <tabStack.Navigator screenOptions={{ headerShown: false }}>
      <tabStack.Screen name="cardHome" component={cardHome} />
    </tabStack.Navigator>
  );
}