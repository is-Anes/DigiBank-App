import React, { useCallback, useState } from 'react';
import { View, Text, Image, TextInput, StatusBar } from 'react-native';
import Button from '../../../component/smallButton';
import { useTheme, CommonActions } from '@react-navigation/native';
import styles from './style';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { LoggedUsedInfo } from '../../../store/actions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import constant from '../../../utility/constant';
import { BarIndicator } from 'react-native-indicators';

export default function index({ navigation }) {
  const { colors, dark } = useTheme();
  // const token = 'aef2a5f9-8b7c-4f07-b69a-66bf58d5ccad';
  // const apiURL = '146.59.146.225:8080/api';
  const kyc = useSelector((state) => state.kycReducer.kyc);
  const user = useSelector((state) => state.kycReducer.user);
  const [UserAccount, setUserAccount] = useState();
  const [loader, setloader] = useState(false);
  const dispatch = useDispatch();

  // const getUserAccount = () =>{
  //   axios.get(`http://146.59.146.225:8080/api/account/${kyc.id}`)
  //   .then(async(response) => {
  //     setUserAccount(response.data)
  //   })
  // }
  const registerHandler = () => {
    setloader(true);
    let formData = new FormData();

    formData.append('firstName', kyc?.firstName);
    formData.append('lastName', kyc?.lastName);
    formData.append('address', kyc?.address);
    formData.append('cin', kyc?.cin);
    formData.append('phoneNumber', kyc?.phoneNumber);
    formData.append('nationality', kyc?.nationality);
    formData.append('email', kyc?.email);
    formData.append('codePIN', kyc?.codePIN);

    formData.append('roles', 'USER');
    formData.append('phoneVerified', true);
    formData.append('mailVerified', false);
    formData.append('avatar', '');

    // formData.append('birthdate', kyc?.phoneNumber);
    formData.append('acountVerified', false);

    formData.append('files', {
      uri: kyc?.frontID?.uri,
      name: kyc?.frontID?.fileName,
      type: kyc?.frontID?.type,
    });
    formData.append('files', {
      uri: kyc?.backID?.uri,
      name: kyc?.backID?.fileName,
      type: kyc?.backID?.type,
    });
    formData.append('files', {
      uri: kyc?.facePhoto?.uri,
      name: kyc?.facePhoto?.fileName,
      type: kyc?.facePhoto?.type,
    });
    axios
      .post(
        `${constant.BASE_URL}${constant.PREFIX_URL}${constant.SAVE}`,
        formData,
        {
          headers: { 'content-type': 'multipart/form-data' },
        }
      )
      .then(async (response) => {
        dispatch(LoggedUsedInfo({ ...response.data }));
        const storedUser = JSON.stringify(response.data);
        await AsyncStorage.setItem('@stored_User', storedUser);
        setTimeout(() => {}, 2000);
        navigation.navigate('WaitingForVerificationScreen');
        setloader(false);
      })
      .catch((error) => {
        setloader(false);
        console.warn(error);
      });
  };
  return (
    <View style={{ flex: 1 }}>
      <StatusBar
        backgroundColor={colors.background}
        barStyle={dark ? 'light-content' : 'dark-content'}
        translucent={true}
      />
      <View style={styles.pageHeader}>
        <Text style={[styles.HeaderText, { color: colors.text }]}>
          Your Profile Recap
        </Text>
        <Text style={[styles.SecondaryText, { color: colors.subText }]}>
          You can always edit things out
        </Text>
        <TextInput
          placeholder={kyc?.phoneNumber}
          placeholderTextColor={colors.placeholderTextColor}
          style={styles.input}
          clearButtonMode={true}
          editable={false}
        />
        <TextInput
          placeholder={kyc?.firstName}
          style={styles.input}
          clearButtonMode={true}
          placeholderTextColor={colors.placeholderTextColor}
          editable={false}
        />
        <TextInput
          placeholder={kyc?.lastName}
          style={styles.input}
          clearButtonMode={true}
          placeholderTextColor={colors.placeholderTextColor}
          editable={false}
        />
        <TextInput
          placeholder={kyc?.cin}
          style={styles.input}
          clearButtonMode={true}
          placeholderTextColor={colors.placeholderTextColor}
          editable={false}
        />
        <TextInput
          placeholder={kyc?.codePIN}
          style={styles.input}
          clearButtonMode={true}
          placeholderTextColor={colors.placeholderTextColor}
          editable={false}
        />
        <TextInput
          placeholder={kyc?.address}
          style={styles.input}
          clearButtonMode={true}
          placeholderTextColor={colors.placeholderTextColor}
          editable={false}
        />
        <TextInput
          placeholder={kyc?.nationality}
          style={styles.input}
          clearButtonMode={true}
          placeholderTextColor={colors.placeholderTextColor}
          editable={false}
        />
        <TextInput
          placeholder={kyc?.postalCode}
          style={styles.input}
          clearButtonMode={true}
          placeholderTextColor={colors.placeholderTextColor}
          editable={false}
        />
        <TextInput
          placeholder={kyc?.email}
          style={styles.input}
          clearButtonMode={true}
          placeholderTextColor={colors.placeholderTextColor}
          editable={false}
        />
      </View>
      <View style={styles.pageFooter}>
        <Button
          disabled={loader ? true : false}
          onPress={() => registerHandler()}
        >
          {loader ? (
              <BarIndicator color="white" size={20} count={3} />
            ) : (
              <Text>Continue</Text>
            )}
        </Button>
      </View>
    </View>
  );
}
