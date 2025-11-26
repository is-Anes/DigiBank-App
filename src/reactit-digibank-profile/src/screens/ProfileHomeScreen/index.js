import React, { useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Container from '../../components/container';
import Option from '../../components/option';
import Title from '../../components/title';
import Avatar from '../../components/Avatar';
import Constant from "../../utility/constant"
import { useSelector } from 'react-redux';
import styles from './style';

export default function index({ navigation }) {
  const user =  useSelector(state => {
    return  state.kycReducer.user
  }) ;
  const { colors } = useTheme();


  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title>Profile</Title>
        <Avatar avatar={user?.avatar
        ? {uri:`${Constant.BASE_URL_PHOTO}${user?.avatar}`}
        : require('../../assets/icons/male.png')}>
          {user?.firstName} {user?.lastName}
        </Avatar>
        <Option details onPress={() => navigation.navigate('PersonalDetails')}>
          Personal details
        </Option>
        <Option account onPress={() => navigation.navigate('AccountDetails')}>
          Account details
        </Option>
        <Option settings onPress={() => navigation.navigate('Settings')}>
          Settings
        </Option>
        <Option passCode onPress={() => navigation.navigate('ChangePasscode')}>
          Change passcode
        </Option>
        <Option privacy>Privacy</Option>
      </Container>
    </View>
  );
}
