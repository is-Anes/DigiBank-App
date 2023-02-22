import React, { useState } from 'react';
import { View } from 'react-native';
import Card from '../../../components/card';
import Container from '../../../components/container';
import Title from '../../../components/title';
import EditProfile from '../../../components/EditProfile';
import LargeButton from '../../../components/largeButton';
import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function index({ navigation }) {
  const { colors } = useTheme();
  const [cardNumber, setcardNumber] = useState('');
  const [oldCvv, setOldCvv] = useState('');
  const [newCvv, setNewCvv] = useState('');
  const [dateExp, setDateExp] = useState('');
  const cardNumberTest = (value) => {
    value.length <= 4 && setcardNumber(value);
  };
  const oldCvvTest = (value) => {
    value.length <= 4 && setOldCvv(value);
  };
  const newCvvTest = (value) => {
    value.length <= 4 && setNewCvv(value);
  };
  const dateExpTest = (value) => {
    value.length <= 4 && setDateExp(value);
  };
  const buttonHundler = () => {
    if (oldCvv == newCvv) {
      alert('ERROR same CVV');
    } else {
      console.warn('youre good to go');
      navigation.navigate('cardHome');
    }
  };
  return (
    <View>
      <Container>
        <Title back>Security</Title>
        <View style={{marginTop:30,flex:1}}>
          <Card Number={'**** **** **** ' + cardNumber+[...Array(4-cardNumber.length).fill('- ')].map((item)=>(item)).toString().replace(',','').replace(',','').replace(',','')} />
          <EditProfile
            label="IBAN"
            value={cardNumber}
            onChangeText={(value) => cardNumberTest(value)}
            keyboardType = 'numeric'
          >
            last 4 desgits
          </EditProfile>
          <EditProfile
            label="Old Cvv"
            value={oldCvv}
            onChangeText={(value) => oldCvvTest(value)}
            keyboardType = 'numeric'
          >
            Old CVV
          </EditProfile>
          <EditProfile
            label="New Cvv"
            value={newCvv}
            onChangeText={(value) => newCvvTest(value)}
            keyboardType = 'numeric'
          >
            Type in your new CVV
          </EditProfile>
          <EditProfile
            label="Date of expiration"
            value={dateExp}
            onChangeText={(value) => dateExpTest(value)}
            keyboardType = 'numeric'
          >
            MM / YYYY
          </EditProfile>
          <LargeButton onPress={() => buttonHundler()}>Confirme</LargeButton>
        </View>
      </Container>
    </View>
  );
}
