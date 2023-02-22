import React, { useState,useRef } from 'react';
import { View, Text, Image } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Container from '../../components/container';
import Title from '../../components/title';
import Input from '../../components/input';
import Button from '../../components/smallButton';
import { useSelector, useDispatch } from 'react-redux';
import { Modalize } from 'react-native-modalize';
import styles from './style';

export default function index({ navigation }) {
  const onOpen = () => {
    modalizeRef.current?.open();
    setModal(true);
  };
  const modalizeRef = useRef(null);
  const [modal, setModal] = useState(false);
  const account = useSelector((state) => state.accountReducer.account);
  const [amount, setAmount] = useState();
  const { colors } = useTheme();
  const btnHandler = () => {
    if (amount <= account.Balance) {
      navigation.navigate('reciever', {
        transfertProcess: {
          amount: amount,
        },
      });
    } else {
      onOpen();
      

    }
  };
  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back>Transfert</Title>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-evenly',
          }}
        >
          <Input
            keyboardType="numeric"
            value={amount}
            onChangeText={(value) => setAmount(value)}
          >
            Transfert amount
          </Input>
          <View style={{ position: 'absolute', marginLeft: 300 }}></View>
        </View>
        <Text style={{ color: colors.subText, padding: 10 }}>
          Transfert fee: 0.550 DT
        </Text>
        <View style={{ alignItems: 'center' }}>
          {amount != null && (
            <Button onPress={() => btnHandler()}>Continue</Button>
          )}
        </View>
        <Modalize
          ref={modalizeRef}
          rootStyle={{ backgroundColor: '#2D56B399' }}
          adjustToContentHeight={true}
          modalStyle={[{ backgroundColor: colors.background }]}
          handlePosition="inside"
        >
          <View style={styles.modalContentStyle}>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Image
                source={require('../../assets/images/noMoney.png')}
                style={styles.ImgEmpty}
              />
              <Text style={[styles.bottomCardsText, { color: colors.text }]}>
               Ops! insuffisance  fees
              </Text>
              <Text style={{ color: colors.subText }}>
               diposit more in your account !
              </Text>
            </View>
          </View>
        </Modalize>
      </Container>
    </View>
  );
}
