import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {AppStack} from 'reactit-digibank-transaction';
import {AppStack as ProfileStack} from 'reactit-digibank-profile';
import {AppStack as CardStack} from 'reactit-digibank-card';
import kyc,{authStack, appStackWaiting} from 'reactit-kyc';
import {useSelector} from 'react-redux';

import {TabNavigation} from './';
const Stack = createStackNavigator();
export function MainStack() {
  const user = useSelector(state => state.kycReducer.user);
  const firstSecurity = useSelector(state => state.kycReducer.firstSecurity);
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {!user ? (
        <Stack.Screen name="kyc" component={kyc} />
      ) : user.acountVerified? (
        <>
         {firstSecurity === false && authStack.map(item => (
            <Stack.Screen name={item.name} component={item.component} />
          ))}
        <Stack.Screen name="main" component={TabNavigation} />
           {AppStack.map(item => (
            <Stack.Screen name={item?.name} component={item.component} />
          ))} 
          {ProfileStack.map(item => (
            <Stack.Screen name={item.name} component={item.component} />
          ))}
          {CardStack.map(item => (
            <Stack.Screen name={item.name} component={item.component} />
          ))}
        </>
      ) : (
        <>
        {appStackWaiting.map(item => (
          <Stack.Screen name={item?.name} component={item.component} />
        ))}
        </>
      )}
    </Stack.Navigator>
  );
}
