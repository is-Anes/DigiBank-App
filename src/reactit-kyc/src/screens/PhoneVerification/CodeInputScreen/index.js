import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import NumericKeyboard from '../../../component/numericKeyboard';
import SmallButton from '../../../component/smallButton';
import LargeButton from '../../../component/largeButton';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import { CommonActions } from '@react-navigation/native';
import { Portal } from 'react-native-portalize';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import constant from '../../../utility/constant';
import { Modalize } from 'react-native-modalize';

import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function phoneNumberMessageScreen({ navigation }) {
  const { colors, dark } = useTheme();
  const modalizeRef = useRef(null);
  const [digit, setDigit] = useState('');
  const [loggedData, setloggedData] = useState();
  const [firstName, setFirstName] = useState('');
  const kyc = useSelector((state) => state.kycReducer.kyc);
  const createTwoButtonAlert = () =>
    Alert.alert('Resend code ?', '', [
      {
        text: "No, i'll wait",
        onPress: () => console.log('Cancel Pressed'),
        style: 'destructive',
      },
      { text: 'Yes', onPress: () => console.log('OK Pressed') },
    ]);
  const ModalbtnHandler = () => {
    navigation.navigate('PassCodeExistedUser');
  };
  const onOpen = () => {
    modalizeRef.current?.open();
  };
  const buttonHandler = () => {
    axios
      .get(
        `${constant.BASE_URL}${constant.PREFIX_URL}${constant.GET_USER_BY_PHONE}${kyc?.phoneNumber}`
      )
      .then(function (response) {
        if (response.status === 200) {
          onOpen();
          setFirstName(JSON.stringify(response.data.firstName));
          setloggedData(response.data);
        }
      })
      .catch(function (error) {
        navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [{ name: 'RegisterStepI' }],
          })
        );
      });
  };

  return (
    <View style={[styles.bigView, { backgroundColor: colors.background }]}>
      <StatusBar
        backgroundColor={colors.background}
        barStyle={dark ? 'light-content' : 'dark-content'}
        translucent={true}
      />
      <View style={styles.pageHeader}>
        <View style={styles.headerText}>
          <Text style={[styles.textStyle, { color: colors.text }]}>
            Enter the 6 digits code
          </Text>
        </View>
        <OTPInputView
          style={{ width: '80%', height: 200 }}
          autoFocusOnLoad
          codeInputFieldStyle={styles.underlineStyleBase}
          codeInputHighlightStyle={styles.underlineStyleHighLighted}
          onCodeFilled={(code) => {
            setDigit(code);
          }}
          pinCount={4}
        />
        <SmallButton
          disabled={digit.length < 4}
          styleBtn={digit.length < 4 && { backgroundColor: colors.subText }}
          onPress={() => buttonHandler()}
        >
          continue
        </SmallButton>

        <TouchableOpacity
          onPress={createTwoButtonAlert}
          activeOpacity={0.5}
          style={{ marginTop: 5 }}
        >
          <Text style={[styles.subText, { color: colors.subText }]}>
            if you haven't recieved the code ?
          </Text>
        </TouchableOpacity>
        <Portal>
          <Modalize
            ref={modalizeRef}
            overlayStyle={{ backgroundColor: `${colors.primary}99` }}
            handleStyle={{ backgroundColor: colors.handleStyle }}
            onClosed={() => ModalbtnHandler()}
            adjustToContentHeight={true}
            HeaderComponent={
              <View style={styles.modalizeHeader}>
                <Text
                  style={[styles.modalizeHeaderText, { color: colors.text }]}
                >
                  Welcome Back !
                </Text>
              </View>
            }
            modalStyle={[
              styles.modalStyle,
              { backgroundColor: colors.background },
            ]}
            handlePosition="inside"
          >
            <View style={styles.modalContentStyle}>
              <Image
                source={require('../../../assets/welcome.png')}
                style={styles.ImgEmpty}
              />
              <Text style={[styles.bottomCardsText, { color: colors.text }]}>
                You'll be redirected to PassCode Input Page
              </Text>
            </View>
          </Modalize>
        </Portal>
      </View>

      <View style={{ flex: 1 }}>
        <NumericKeyboard
          onPress={(number) =>
            number === 'x'
              ? setDigit(`${digit.substring(0, digit.length - 1)}`)
              : setDigit(`${digit}${number}`)
          }
        />
      </View>
    </View>
  );
}
