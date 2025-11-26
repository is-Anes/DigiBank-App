import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Info from '../../components/info';
import Container from '../../components/container';
import Title from '../../components/title';
import { useSelector, useDispatch } from 'react-redux';
import styles from './style';

export default function index({ navigation }) {
  const { colors } = useTheme();

  const user = useSelector((state) => state.kycReducer.user);
  const account = useSelector((state) => state.accountReducer.account);

  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back>Account Details</Title>
        <View style={{ height: '100%', marginTop: 60 }}>
          <Info  label="Beneficiaire's name">
            {user?.firstName} {user?.lastName}
          </Info>
          <Info  label="IBAN">
            {account.IBAN}
          </Info>
          <Info  label="Bank">
            {account.Bank}
          </Info>
          <Info  label="Bank Branch Adress">
            {account.Branch}
          </Info>
          <Info  label="Account Type">
            Saving Account
          </Info>
        </View>
      </Container>
    </View>
  );
}
