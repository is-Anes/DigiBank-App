import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, StatusBar } from 'react-native';
import NumericKeyboard from '../../../component/numericKeyboard';
import { useTheme } from '@react-navigation/native';
import LottieView from 'lottie-react-native';
import { CommonActions } from '@react-navigation/native';
import { useSelector,useDispatch } from 'react-redux';
import axios from 'axios';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { LoggedUsedInfo, SetFirstSecurity } from '../../../store/actions';
import styles from './style';
import constant from '../../../utility/constant';

export default function index({ navigation }) {
  const { colors,dark } = useTheme();
  const [passCode, setPassCode] = useState('');
  const dispatch = useDispatch();
  const [Token, setToken] = useState();
  const [userDetails, setuserDetails] = useState();
  const [grant_type, setstate] = useState('client_credentials');
  const kyc = useSelector((state) => state.kycReducer.kyc);
  const user = useSelector((state) => state.kycReducer.user);
  const getUserDetails = () => {
    axios
      .get(
        `${constant.BASE_URL}${constant.PREFIX_URL}${constant.GET_USER_OBJECT_BY_PHONENUMBER}${kyc?.phoneNumber}`
      )
      .then(async function (response) {
        setuserDetails(response.data);
      })
      .catch(function (error) {
        console.warn('error: ' + error);
      });
  };
  const onFinishAnimation = async () => {
    if (user) {
      if (passCode === /*user.passCode*/ '1111') {
        dispatch(SetFirstSecurity(true))
        navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [{ name: 'main' }],
          })
        )
      } else {
        setPassCode('')
      }
    } else {
    
    // axios
    //   .post('http://192.168.100.34:8080/oauth/token', {
    //     params: {
    //       username: kyc?.phoneNumber,
    //       password: passCode,
    //       grant_type
    //     },
    //     auth: {
    //       password: 'khaled123',
    //       username: 'khaled',
    //     },
    //   })
    //   .then(async (responseToken) => {
    //     console.warn(responseToken);
    //     if(responseToken.status === 200) {
    axios
      .get(
        `${constant.BASE_URL}${constant.PREFIX_URL}${constant.GET_USER_OBJECT_BY_PHONENUMBER}${kyc?.phoneNumber}`
      )
      .then(async function (response) {
        if(response.status === 200) {
           dispatch(LoggedUsedInfo({ ...response.data,passCode }));
        const storedUser = JSON.stringify({...response.data,passCode});
        await AsyncStorage.setItem('@stored_User', storedUser);
        }
      })
      .catch(function (error) {
        console.warn('error: ' + error);
      });
  //   }
  //  })
    }
  };
  useEffect(() => {}, [kyc]);
  return (
    <View style={{ flex: 1 }}>
       <StatusBar
        backgroundColor={colors.background}
        barStyle={dark ?'light-content' : 'dark-content'}
        translucent={true} />
      <View style={styles.pageHeader}>
        <View style={styles.headerText}>
          <Text style={[styles.textStyle, { color: colors.text }]}>
            Type In Your PassCode
          </Text>
          <Text style={[styles.textStyle, { color: colors.text }]}>
            to get to Your DigiBank Account
          </Text>
          <Text style={[styles.subtextStyle, { color: colors.subText }]}>
            click here if you forgot it
          </Text>
        </View>
        <View style={{ flexDirection: 'row', marginTop: 20, padding: 20 }}>
          {[1, 2, 3, 4].map((index) => (
            <View
              style={
                passCode?.length >= index
                ? [styles.circleBlue,{backgroundColor:colors.primary}]
                : [styles.circleWhite,{backgroundColor:colors.background,borderColor:colors.primary}]
                  
              }
            />
          ))}
        </View>
        {passCode.length == 4 && (
          <LottieView
            source={require('../../../assets/images/lock.json')}
            style={styles.img}
            autoPlay
            loop={false}
            onAnimationFinish={() => onFinishAnimation()}
          />
        )}
      </View>
      <View style={{ flex: 1 }}>
        <NumericKeyboard
          onPress={(number) =>
            number === 'x'
              ? setPassCode(`${passCode.substring(0, passCode.length - 1)}`)
              : setPassCode(`${passCode}${number}`)
          }
        />
      </View>
    </View>
  );
}
