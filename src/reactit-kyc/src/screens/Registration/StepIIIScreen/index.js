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
  const [email, setEmail] = useState('');
  const [cin, setCin] = useState('');
  const flashEmail = useRef();
  const buttonHandler = () => {
    if (!kyc?.email || !kyc?.cin) {
      flashEmail.current?.showMessage({
        message: 'Some informations are missed !',
        backgroundColor: colors.primary,
        hideStatusBar: 'fade',
        floating: 'true',
        position: 'top',
      });
    } else {
      dispatch(KycRegisterInfos(email));
      navigation.navigate('IdCardFront');
    }
  };
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.pageHeader}>
        <FlashMessage position="top" ref={flashEmail} />
        <Text style={[styles.headerText, { color: colors.text }]}>
          What is your ID number and your email
        </Text>
        <Input
          style={styles.input}
          placeholder="CIN"
          onChangeText={(cin) => dispatch(KycRegisterInfos({ cin }))}
          placeholderTextColor={colors.placeholderTextColor}
          keyboardType="numeric"
        />
        <Input
          style={styles.input}
          placeholder="Email"
          onChangeText={(email) => dispatch(KycRegisterInfos({ email }))}
          placeholderTextColor={colors.placeholderTextColor}
          keyboardType = 'email-address'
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
              <Text
                style={[styles.CircleText, { color: colors.CircleTextColor }]}
              >
                Personal
              </Text>
              <Text
                style={[styles.CircleText, { color: colors.CircleTextColor }]}
              >
                Details
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <View style={[styles.circleBlue,{backgroundColor:colors.primary}]}>
                <Image
                  source={require('../../../assets/images/check.png')}
                  style={styles.img}
                />
              </View>
              <Text
                style={[styles.CircleText, { color: colors.CircleTextColor }]}
              >
                Home
              </Text>
              <Text
                style={[styles.CircleText, { color: colors.CircleTextColor }]}
              >
                Address
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <View style={[styles.circleBlue,{backgroundColor:colors.primary}]}>
                <Image
                  source={require('../../../assets/images/check.png')}
                  style={styles.img}
                />
              </View>
              <Text
                style={[styles.CircleText, { color: colors.CircleTextColor }]}
              >
                Email
              </Text>
              <Text
                style={[styles.CircleText, { color: colors.CircleTextColor }]}
              >
                Address
              </Text>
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
