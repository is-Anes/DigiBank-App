import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

//  Home Screens
import ProfileScreen from './src/screens/ProfileHomeScreen';
import PersonalDetailsScreen from './src/screens/PersonalDetails';
import AccountDetailsScreen from './src/screens/AccountDetails';
import Settings from './src/screens/SettingsScreen';
import Language from './src/screens/SettingsScreen/LanguageScreen';
import ChangePasscode from './src/screens/ChangePassCode';


export const AppStack = [
  { name: 'PersonalDetails', component: PersonalDetailsScreen },
  { name: 'AccountDetails', component: AccountDetailsScreen },
  { name: 'Settings', component: Settings },
  { name: 'Language', component: Language },
  { name: 'ChangePasscode', component: ChangePasscode },
];

const tabStack = createStackNavigator();

export function tabsStack() {
  return (
    <tabStack.Navigator screenOptions={{ headerShown: false }}>
      <tabStack.Screen name="ProfileScreen" component={ProfileScreen} />
    </tabStack.Navigator>
  );
}