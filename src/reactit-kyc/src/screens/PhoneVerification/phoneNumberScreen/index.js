import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
  StatusBar
} from 'react-native';
import NumericKeyboard from '../../../component/numericKeyboard';
import SmallButton from '../../../component/smallButton';
import CountryPicker from 'react-native-country-picker-modal';
import { useTheme } from '@react-navigation/native';
import { KycRegisterInfos } from '../../../store/actions';
import { useSelector, useDispatch } from 'react-redux';

import styles from './style';
export default function phoneNumberScreen({ navigation }) {
  const { colors,dark } = useTheme();
  const dispatch = useDispatch();
  const kyc = useSelector((state) => state.kycReducer.kyc);
  const onSelect = (country) => {
    setCountryCode(country.cca2);
    setCountry(country);
  };
  const [countryCode, setCountryCode] = useState('TN');
  const [country, setCountry] = useState(null);
  const [withFlag, setWithFlag] = useState(true);
  const [withFilter, setWithFilter] = useState(true);
  const [withAlphaFilter, setWithAlphaFilter] = useState(true);
  const [withCallingCode, setWithCallingCode] = useState(true);
  const [withCountryNameButton, setWithCountryNameButton] = useState(false);
  const [visible, setVisible] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  const DismissKeyboard = ({ children }) => (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      {children}
    </TouchableWithoutFeedback>
  );

  const buttonHandler = () => {
    dispatch(KycRegisterInfos({ phoneNumber }));
    navigation.navigate('PhoneNumberMessage');
  };
  return (
    <View style={[styles.bigView, { backgroundColor: colors.background }]}>
       <StatusBar
        backgroundColor={colors.background}
        barStyle={dark ?'light-content' : 'dark-content'}
        translucent={true} />
      <View style={[styles.pageHeader, { backgroundColor: colors.background }]}>
        <View style={styles.headerText}>
          <Text style={[styles.textStyle, { color: colors.text }]}>
            welcome
          </Text>
          <Text style={[styles.textStyle, { color: colors.text }]}>
            what's your phoneNumber ?
          </Text>
        </View>
        <View style={{ flexDirection: 'row', marginTop: 20 }}>
          <CountryPicker
            {...{
              countryCode,
              withCountryNameButton,
              withFilter,
              withFlag,
              withAlphaFilter,
              withCallingCode,
              onSelect,
              onClose: () => setVisible(false),
              onOpen: () => setVisible(true),
            }}
          />
          <View style={styles.devider} />
          <DismissKeyboard>
            <TextInput
              placeholder="Type in Your Phone Number"
              style={[
                styles.input,
                { borderColor: colors.borderColor },
                { color: colors.text },
              ]}
              editable={false}
              onChangeText={(value) => setPhoneNumber(value)}
              value={phoneNumber}
              placeholderTextColor={colors.input}
            />
          </DismissKeyboard>
        </View>

        <SmallButton
          onPress={() => buttonHandler()}
          disabled={phoneNumber.length < 8}
          styleBtn={
            phoneNumber.length < 8 && { backgroundColor: colors.subText }
          }
        >
          Continue
        </SmallButton>
      </View>
      <View style={{ flex: 1 }}>
        <NumericKeyboard
          onPress={(number) =>
            phoneNumber.length < 8
              ? number === 'x'
                ? setPhoneNumber(
                    `${phoneNumber.substring(0, phoneNumber.length - 1)}`
                  )
                : phoneNumber.length < 8 &&
                  setPhoneNumber(`${phoneNumber}${number}`)
              : number === 'x'
              ? setPhoneNumber(
                  `${phoneNumber.substring(0, phoneNumber.length - 1)}`
                )
              : alert('cant be more than 8 digits')
          }
        />
      </View>
    </View>
  );
}
