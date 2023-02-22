import React, { useState, useRef } from 'react';
import { View, Text, RefreshControl, ScrollView, Image, StatusBar } from 'react-native';
import Button from '../../component/smallButton';
import LottieView from 'lottie-react-native';
import { Modalize } from 'react-native-modalize';
import { useTheme } from '@react-navigation/native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles from './style';
import axios from 'axios';
import { LoggedUsedInfo } from '../../store/actions';
import constant from '../../utility/constant'
const wait = (timeout) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};
export default function index({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const user = useSelector((state) => state.kycReducer.user);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    axios
      .get(
        `${constant.BASE_URL}${constant.PREFIX_URL}${constant.GET_USER_OBJECT_BY_PHONENUMBER}${user?.phoneNumber}`
      )
      .then(async function (response) {
        if (response.status == 200) {
          if (response.data?.acountVerified == true) {
            const storedUser = JSON.stringify(response.data);
            await AsyncStorage.setItem(
              '@stored_User',
              JSON.stringify({ ...user, ...response.data })
            );
          }
          dispatch(LoggedUsedInfo({ ...user, ...response.data }));
        }
      })
      .then(() => setRefreshing(false))
      .catch(function (error) {
        console.warn('error: ' + error);

        setRefreshing(false);
      });
  }, []);
  const { colors, dark } = useTheme();
  const dispatch = useDispatch();
  const kyc = useSelector((state) => state.kycReducer.kyc);

  return (
    <View style={[styles.BigView, { backgroundColor: colors.background }]}>
       <StatusBar
        backgroundColor={colors.background}
        barStyle={dark ?'light-content' : 'dark-content'}
        translucent={true} />
      <ScrollView
        contentContainerStyle={styles.BigView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.pageHeader}>
          <Text style={[styles.HeaderText, { color: colors.text }]}>
            {user?.firstName}, you're one step away ...
          </Text>
          <Text style={[styles.SecondaryText, { color: colors.subText }]}>
            we're now verifying your account
          </Text>
          <Text style={[styles.SecondaryText, { color: colors.subText }]}>
            pull down to refresh and check if we're done
          </Text>
          <Image
            style={styles.imgWait}
            source={require('../../assets/waiting.png')}
          />
        </View>
      </ScrollView>
    </View>
  );
}
