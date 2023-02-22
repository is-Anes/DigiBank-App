import React, { useState, useEffect } from 'react';
import { View, Text,StatusBar } from 'react-native';
import NumericKeyboard from '../../../component/numericKeyboard';
import { useTheme } from '@react-navigation/native';
import LottieView from 'lottie-react-native';
import { CommonActions } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { KycRegisterInfos } from '../../../store/actions';
import styles from './style';

export default function index({ navigation }) {
  const { colors,dark } = useTheme();
  const [passCode, setPassCode] = useState('');
  const dispatch = useDispatch();
  const kyc = useSelector((state) => state.kycReducer.kyc);
  const onFinishAnimation = () => {
    dispatch(KycRegisterInfos({ codePIN: passCode }));
    navigation.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [{ name: 'RegistrationRecap' }],
      })
    );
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
            Create Your Passcode
          </Text>
          <Text style={[styles.textStyle, { color: colors.text }]}>
            For Your DigiBank Account
          </Text>
          <Text style={[styles.subtextStyle, { color: colors.subText }]}>
            For your own security, don't use easy combinations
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
