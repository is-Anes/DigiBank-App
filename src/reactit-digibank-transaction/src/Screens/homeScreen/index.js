import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Container from '../../components/container';
import Title from '../../components/title';
import Option from '../../components/option';
import styles from './style';

export default function index({ navigation }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
          <Title>Transfert</Title>
          <Option transfert arrow onPress={() => navigation.navigate('transfert')}>Transfert</Option>
          <Option beneficiaries arrow onPress={() => navigation.navigate('beneficiaries')}>beneficiaries</Option>
          <Option transactions arrow onPress={() => navigation.navigate('Transactions')}>Transactions</Option>
          <Option CurrencyConvertor arrow onPress={() => navigation.navigate('Currency')}>Currency convertor</Option>
      </Container>
    </View>
  );
}
