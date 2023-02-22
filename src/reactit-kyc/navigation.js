import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

//  KYC Screens 
import phoneNumberScreen from "./src/screens/PhoneVerification/phoneNumberScreen";
import phoneNumberMessageScreen from "./src/screens/PhoneVerification/CodeInputScreen";
import RegisterStepIScreen from "./src/screens/Registration/StepIScreen"
import RegisterStepIIScreen from "./src/screens/Registration/StepIIScreen"
import RegisterStepIIIScreen from "./src/screens/Registration/StepIIIScreen"
import IdCardFront from "./src/screens/Registration/IdCardFrontScreen"
import IdCardFrontVerification from "./src/screens/Registration/idFrontVerificationScreen"
import IdCardBackVerification from "./src/screens/Registration/idBackVerificationScreen"
import IdCardBack from "./src/screens/Registration/IdCardBackScreen"
import passCode from "./src/screens/Registration/PassCodeScreen"
import PassCodeExistedUser from "./src/screens/Registration/PassCodeExistedUser"
import fingerPrint from "./src/screens/Registration/FingerPrintScreen"
import faceIdScreen from "./src/screens/Registration/FacIdScreen"
import profilePic from "./src/screens/Registration/profilePicScreen"
import SelfieVerification from "./src/screens/Registration/SelfieVerificationScreen"
import RegistrationRecap from "./src/screens/Registration/RegistrationRecapScreen"
import WaitingForVerificationScreen from './src/screens/WaitingForVerificationScreen'

const Stack = createStackNavigator();

export function AppStack(props) {

 
  return (
    
  
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="PhoneNumber" component={phoneNumberScreen} />
        <Stack.Screen name="PhoneNumberMessage" component={phoneNumberMessageScreen} />
        <Stack.Screen name="RegisterStepI" component={RegisterStepIScreen} />
        <Stack.Screen name="RegisterStepII" component={RegisterStepIIScreen} />
        <Stack.Screen name="RegisterStepIII" component={RegisterStepIIIScreen} />
        <Stack.Screen name="IdCardFront" component={IdCardFront} />
        <Stack.Screen name="IdCardFrontVerification" component={IdCardFrontVerification} />
        <Stack.Screen name="IdCardBackVerification" component={IdCardBackVerification} />
        <Stack.Screen name="SelfieVerification" component={SelfieVerification} />
        <Stack.Screen name="IdCardBack" component={IdCardBack} />
        <Stack.Screen name="passCode" component={passCode} />
        <Stack.Screen name="PassCodeExistedUser" component={PassCodeExistedUser} />
        <Stack.Screen name="fingerPrint" component={fingerPrint} />    
        <Stack.Screen name="faceIdScreen" component={faceIdScreen} />   
        <Stack.Screen name="profilePic" component={profilePic} />   
        <Stack.Screen name="RegistrationRecap" component={RegistrationRecap} />   
      </Stack.Navigator>

  
  );
}

export const authStack = [
  { name: 'PassCodeExistedUser', component: PassCodeExistedUser },
];

export const appStackWaiting = [
  { name: 'WaitingForVerificationScreen', component: WaitingForVerificationScreen },
]