import React, { useState, useRef } from 'react';
import { View, Text, Image } from 'react-native';
import FlashMessage from 'react-native-flash-message';
import Input from '../../../component/input';
import Button from '../../../component/smallButton';
import { useTheme } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { KycRegisterInfos } from '../../../store/actions';
import styles from './style';

export default function index({ navigation }) {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const kyc = useSelector((state) => state.kycReducer.kyc);
  const flashLoginb = useRef();
  const [address, setAddress] = useState('');
  const [nationality, setCountry] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const buttonHandler = () => {
    if (!kyc?.address || !kyc?.nationality || !kyc?.postalCode) {
      flashLoginb.current?.showMessage({
        message: 'Some informations are missed !',
        backgroundColor: colors.primary,
        hideStatusBar: 'fade',
        floating: 'true',
        position: 'top',
      });
    } else if ((kyc?.address).length <4 || (kyc?.nationality).length <4 || (kyc?.postalCode).length <4) {
      flashLoginb.current?.showMessage({
        message: 'adress must have at least 4 characters',
        backgroundColor: colors.primary,
        hideStatusBar: 'fade',
        floating: 'true',
        position: 'top',
      });
    }else{
      dispatch(KycRegisterInfos(address,nationality,postalCode))
      navigation.navigate('RegisterStepIII');
    }
  };
  return (
    <View style={{flex:1}}>
      <View style={styles.pageHeader}>
        <FlashMessage position="top" ref={flashLoginb} />
        <Text style={[styles.headerText,{color:colors.text}]}>What is your home address</Text>
        <Text style={[styles.SecondaryText,{color:colors.subText}]}>
          You can always go back and edit things out
        </Text>
        <Input
          style={styles.input}
          placeholder="Address"
          onChangeText={(address) =>  dispatch(KycRegisterInfos({ address }))}
          placeholderTextColor={colors.placeholderTextColor}
        />
        <Input
          placeholder="nationality"
          onChangeText={(nationality) =>  dispatch(KycRegisterInfos({ nationality }))}
          placeholderTextColor={colors.placeholderTextColor}
        />
        <Input
          placeholder="Postal Code"
          onChangeText={(postalCode) =>  dispatch(KycRegisterInfos({ postalCode }))}
          placeholderTextColor={colors.placeholderTextColor}
        />
        <View
          style={{
            alignItems: 'center',
            width: '80%',
            height: 10,
            justifyContent: 'center',
            marginTop: 60,
          }}
        >
          <View style={[styles.line,{backgroundColor:colors.primary}]} />
          <View style={styles.Circles}>
            <View style={{ alignItems: 'center' }}>
              <View style={[styles.circleBlue,{backgroundColor:colors.primary}]}>
                <Image
                  source={require('../../../assets/images/check.png')}
                  style={styles.img}
                />
              </View>
              <Text style={[styles.CircleText,{color:colors.CircleTextColor}]}>Personal</Text>
              <Text style={[styles.CircleText,{color:colors.CircleTextColor}]}>Details</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <View style={[styles.circleBlue,{backgroundColor:colors.primary}]}>
                <Image
                  source={require('../../../assets/images/check.png')}
                  style={styles.img}
                />
              </View>
              <Text style={[styles.CircleText,{color:colors.CircleTextColor}]}>Home</Text>
              <Text style={[styles.CircleText,{color:colors.CircleTextColor}]}>Address</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <View style={styles.circleWhite}></View>
              <Text style={[styles.CircleText,{color:colors.CircleTextColor}]}>Email</Text>
              <Text style={[styles.CircleText,{color:colors.CircleTextColor}]}>Address</Text>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.pageFooter}>
        <Button onPress={() => buttonHandler()}> Continue </Button>
      </View>
    </View>
  );
}
