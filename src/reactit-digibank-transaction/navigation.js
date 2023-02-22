import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

//  Transaction Screens
import TransactionHome from './src/Screens/homeScreen';
import Transactions from './src/Screens/transactionsScreen';
import Transfert from './src/Screens/transfertScreen';
import Currency from './src/Screens/CurrencyConvertorScreen';
import beneficiaries from './src/Screens/beneficiariesScreen';
import forMe from './src/Screens/beneficiariesScreen/forMeScreen';
import forAnotherPerson from './src/Screens/beneficiariesScreen/forAnotherPersonScreen';
import forCompany from './src/Screens/beneficiariesScreen/forCompanyScreen';
import reciever from './src/Screens/transfertScreen/RecieverScreen';

export const AppStack = [
  { name: 'Transactions', component: Transactions },
  { name: 'transfert', component: Transfert },
  { name: 'beneficiaries', component: beneficiaries },
  { name: 'forMe', component: forMe },
  { name: 'forAnotherPerson', component: forAnotherPerson },
  { name: 'forCompany', component: forCompany },
  { name: 'reciever', component: reciever },
  { name: 'Currency', component: Currency },
];

const tabStack = createStackNavigator();

export function tabsStack() {
  return (
    <tabStack.Navigator screenOptions={{ headerShown: false }}>
      <tabStack.Screen name="transactionHome" component={TransactionHome} />
    </tabStack.Navigator>
  );
}
