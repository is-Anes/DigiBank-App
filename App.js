/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React, {useEffect} from 'react';
import {LightTheme, DarkTheme} from './src/Utility/theme';
import {NavigationContainer} from '@react-navigation/native';
import {AppearanceProvider, useColorScheme} from 'react-native-appearance';
import {MainStack} from './src/navigation';
import {Provider} from 'react-redux';
import {LoggedUsedInfo} from './src/reactit-kyc/src/store/actions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch,useSelector} from 'react-redux';
import SplashScreen from 'react-native-splash-screen'

import {store} from './src/store/configStore';
import {Host} from 'react-native-portalize'
import { setTheme } from './src/store/actions/theme';
const App = () => {
 useEffect(() => {
 }, [])
  return (
    <Provider store={store}>
    <Appz/>
    </Provider>
  );
};


const  Appz= () => {

  const scheme = useColorScheme();
  const dispatch = useDispatch();

  const dark = useSelector(state => state.themeReducer.dark)
  useEffect(async () => {
    await AsyncStorage.getItem('@stored_User').then((value)=>{
      if(value !== null){
        dispatch(LoggedUsedInfo(JSON.parse(value)))
      }
    }
    );
      
      await AsyncStorage.getItem('theme').then((value)=> 
      {
        if(value !== null){
      dispatch(setTheme(JSON.parse(value) === true))
      }else{
        dispatch(setTheme(scheme === "dark"))
      }
    })
    
 await SplashScreen.hide();
    
  }, []);
  return (
    <AppearanceProvider>
    {/* <Kyc theme={scheme === "dark" ? DarkTheme : LightTheme}/> */}
    <NavigationContainer theme={dark ? DarkTheme : LightTheme}>
            <Host>
      <MainStack />
      </Host>
    </NavigationContainer>
  </AppearanceProvider>
  )
}


export default App;
