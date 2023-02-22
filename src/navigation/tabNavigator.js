import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {tabsStack as tabsStackTransaction} from 'reactit-digibank-transaction';
import {tabsStack as tabsStackHome} from 'reactit-digibank-home';
import {tabsStack as tabsStackAnalytics} from 'reactit-digibank-analytics';
import {tabsStack as tabsStackProfile} from 'reactit-digibank-profile';
import {tabsStack as tabsStackCard} from 'reactit-digibank-card';
import card from 'reactit-digibank-card';
import {useTheme} from '@react-navigation/native';
import {Image} from 'react-native';
import { useSelector } from 'react-redux';

const Tab = createBottomTabNavigator();
export function TabNavigation() {
  const {colors,dark} = useTheme();
  return (
    <Tab.Navigator
      tabBarOptions={{
        showIcon: true,
        activeTintColor: colors.text,
        style: {
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          borderTopColor: dark ? colors.headerBackGround : '#eaeaea',
          borderLeftColor: dark ? colors.headerBackGround :'#eaeaea',
          borderRightColor: dark ? colors.headerBackGround :'#eaeaea',
          borderTopWidth: 0.9,
          borderLeftWidth: 0.9,
          borderRightWidth: 0.9,
          shadowColor: '#000',
        },
      }}>
      <Tab.Screen
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({focused}) => (
            <Image
            style={{width: focused ? 45 : 30 ,height: focused ? 45 : 30,resizeMode:'contain'}}
              source={
                focused
                  ? dark ? require('../assets/tabIcons/homeActivatedDark.png') : require('../assets/tabIcons/homeActivated.png')
                  : dark ? require('../assets/tabIcons/homeDeactivatedDark.png') : require('../assets/tabIcons/homeDeactivated.png')
              }
            />
          ),
        }}
        name="Home"
        component={tabsStackHome}
      />
      <Tab.Screen
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({focused}) => (
            <Image
            style={{width: focused ? 45 : 30 ,height: focused ? 45 : 30,resizeMode:'contain'}}
              source={
                focused
                  ? dark ? require('../assets/tabIcons/analyticsActivatedDark.png') : require('../assets/tabIcons/analyticsActivated.png')
                  : dark ? require('../assets/tabIcons/analyticsDeactivatedDark.png') : require('../assets/tabIcons/analyticsDeactivated.png')
              }
            />
          ),
        }}
        name="Analytics"
        component={tabsStackAnalytics}
      />
      <Tab.Screen
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({focused}) => (
            <Image
            style={{width: focused ? 45 : 20 ,height: focused ? 45 : 30,resizeMode:'contain'}}
              source={
                focused
                  ? dark ? require('../assets/tabIcons/transactionActivatedDark.png') : require('../assets/tabIcons/transactionActivated.png')
                  : dark ? require('../assets/tabIcons/transactionDeactivatedDark.png') : require('../assets/tabIcons/transactionDeactivated.png')
              }
            />
          ),
        }}
        name="Transaction"
        component={tabsStackTransaction}
      />
      <Tab.Screen
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({focused}) => (
            <Image
            style={{width: focused ? 45 : 25 ,height: focused ? 45 : 30,resizeMode:'contain'}}
              source={
                focused
                  ? dark ? require('../assets/tabIcons/cardActivatedDark.png') : require('../assets/tabIcons/cardActivated.png')
                  : dark ? require('../assets/tabIcons/cardDeactivatedDark.png') : require('../assets/tabIcons/cardDeactivated.png')
              }
            />
          ),
        }}
        name="Card"
        component={tabsStackCard}
      />
      <Tab.Screen
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({focused}) => (
            <Image
            style={{width: focused ? 45 : 30 ,height: focused ? 45 : 20,resizeMode:'contain'}}
              source={
                focused
                  ? dark ? require('../assets/tabIcons/profileActivatedDark.png') : require('../assets/tabIcons/profileActivated.png')
                  : dark ? require('../assets/tabIcons/profileDeactivatedDark.png') : require('../assets/tabIcons/profileDeactivated.png')
              }
            />
          ),
        }}
        name="Profile"
        component={tabsStackProfile}
      />
    </Tab.Navigator>
  );
}
