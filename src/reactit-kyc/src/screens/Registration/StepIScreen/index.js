import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StatusBar,
  TouchableOpacity,
  Platform,
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import FlashMessage from 'react-native-flash-message';
import Input from '../../../component/input';
import Button from '../../../component/smallButton';
import { Modalize } from 'react-native-modalize';
import { useTheme } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { KycRegisterInfos } from '../../../store/actions';
import styles from './style';
import moment from 'moment';

export default function index({ navigation }) {
  const { colors, dark } = useTheme();
  const dispatch = useDispatch();
  const kyc = useSelector((state) => state.kycReducer.kyc);
  const flashLogin = useRef();
  const modalizeRef = useRef(null);
  const onOpen = () => {
    modalizeRef.current?.open();
  };
  const onClose = () => {
    modalizeRef.current?.close();
  };
  const buttonHandler = () => {
    const dateAfterConvert = moment(kyc.birthdate).format('YYYY');
    const CurrentDate = moment(new Date()).format('YYYY');

    if (!kyc?.firstName || !kyc?.lastName || !kyc?.birthdate) {
      flashLogin.current.showMessage({
        message: 'Some informations are missed !',
        backgroundColor: colors.primary,
        hideStatusBar: 'fade',
        floating: 'true',
        position: 'top',
      });
    } else if (CurrentDate - dateAfterConvert < 16) {
      flashLogin.current.showMessage({
        message: 'You must be 16 or older  !',
        backgroundColor: colors.primary,
        hideStatusBar: 'fade',
        floating: 'true',
        position: 'top',
      });
    } else {
      // dispatch(KycRegisterInfos({ firstName, lastName, date }));
      navigation.navigate('RegisterStepII');
    }
  };
  return (
    <View style={[styles.bigView, { backgroundColor: colors.background }]}>
      <StatusBar
        backgroundColor={colors.background}
        barStyle={dark ? 'light-content' : 'dark-content'}
        translucent={true}
      />
      <View style={styles.pageHeader}>
        <FlashMessage position="top" />
        <Text style={[styles.headerText, { color: colors.text }]}>
          introduce yourself
        </Text>
        <Input
          style={styles.input}
          placeholder="first legal name"
          value={kyc?.firstName}
          onChangeText={(firstName) =>
            dispatch(KycRegisterInfos({ firstName }))
          }
          placeholderTextColor={colors.placeholderTextColor}
        />
        <Input
          placeholder="last legal name"
          placeholderTextColor={colors.placeholderTextColor}
          onChangeText={(lastName) => dispatch(KycRegisterInfos({ lastName }))}
        />
        {Platform.OS === 'ios' ? (
          <Input
          onPressIn={() => { onOpen()}}
            placeholder="date of birth"
            editable={false}
            value={
              kyc?.birthdate ? moment(kyc?.birthdate).format('DD MMM YYYY') : ''
            }
            placeholderTextColor={colors.placeholderTextColor}
          />
        ) : (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => onOpen()}
            style={{ width: '100%', alignItems: 'center' }}
          >
            <Input
              placeholder="date of birth"
              editable={false}
              value={
                kyc?.birthdate
                  ? moment(kyc?.birthdate).format('DD MMM YYYY')
                  : ''
              }
              placeholderTextColor={colors.placeholderTextColor}
            />
          </TouchableOpacity>
        )}

        <View
          style={{
            alignItems: 'center',
            width: '80%',
            height: 10,
            justifyContent: 'center',
            marginTop: 60,
          }}
        >
          <View style={[styles.line, { backgroundColor: colors.primary }]} />
          <View style={styles.Circles}>
            <View style={{ alignItems: 'center' }}>
              <View
                style={[styles.circleBlue, { backgroundColor: colors.primary }]}
              >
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
              <View style={styles.circleWhite}></View>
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
              <View style={styles.circleWhite}></View>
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
      <Modalize
        ref={modalizeRef}
        overlayStyle={{ backgroundColor: `${colors.primary}99` }}
        adjustToContentHeight={true}
        modalStyle={[styles.modalStyle, { backgroundColor: colors.background }]}
        handlePosition="inside"
        handleStyle={{ backgroundColor: colors.handleStyle }}
      >
        <View style={styles.modalContentStyle}>
          <DatePicker
            mode="date"
            fadeToColor={colors.background}
            date={kyc?.birthdate ? kyc?.birthdate : new Date()}
            onDateChange={(date) =>
              dispatch(KycRegisterInfos({ birthdate: date }))
            }
            androidVariant="iosClone"
            textColor={colors.text}
          />
          <Button onPress={() => onClose()}>Done</Button>
        </View>
      </Modalize>
      <FlashMessage position="top" ref={flashLogin} />
      <View style={styles.pageFooter}>
        <Button onPress={() => buttonHandler()}>Continue</Button>
      </View>
    </View>
  );
}
