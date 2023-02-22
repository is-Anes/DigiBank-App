import React, { useState, useRef } from 'react';
import { View, Image, Text, Dimensions } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Modalize } from 'react-native-modalize';

import Container from '../../components/container';
import Title from '../../components/title';
import InputSmall from '../../components/inputSmall';
import CurrencyTableCell from '../../components/CurrencyTableCell';
import styles from './style';

export default function index({ navigation }) {
  const windowHeight = Dimensions.get('window').height;

  const Currencies = [
    {
      Currency: 'Euro-EUR',
      Unit: 1,
      Purchase: 1.111,
      Sale: 3.296,
      flag: require('../../assets/images/euro.png'),
    },
    {
      Currency: 'Dollar-USD',
      Unit: 1,
      Purchase: 3.243,
      Sale: 3.296,
      flag: require('../../assets/images/usa.png'),
    },
    {
      Currency: 'Dinar-TND',
      Unit: 1,
      Purchase: 3.243,
      Sale: 3.296,
      flag: require('../../assets/images/tunisia.png'),
    },
    {
      Currency: 'Riyal-SAR',
      Unit: 1,
      Purchase: 3.243,
      Sale: 3.296,
      flag: require('../../assets/images/saudi.png'),
    },
    {
      Currency: 'Canadian Dollar-CAD',
      Unit: 1,
      Purchase: 3.243,
      Sale: 3.296,
      flag: require('../../assets/images/canada.png'),
    },
    {
      Currency: 'AED-UAE Dirham',
      Unit: 1,
      Purchase: 3.243,
      Sale: 3.296,
      flag: require('../../assets/images/AED.png'),
    },
    {
      Currency: 'Euro-EUR',
      Unit: 1,
      Purchase: 3.243,
      Sale: 3.296,
      flag: require('../../assets/images/euro.png'),
    },
    {
      Currency: 'Dollar-USD',
      Unit: 1,
      Purchase: 3.243,
      Sale: 3.296,
      flag: require('../../assets/images/usa.png'),
    },
    {
      Currency: 'Dinar-TND',
      Unit: 1,
      Purchase: 3.243,
      Sale: 3.296,
      flag: require('../../assets/images/tunisia.png'),
    },
    {
      Currency: 'Riyal-SAR',
      Unit: 1,
      Purchase: 3.243,
      Sale: 3.296,
      flag: require('../../assets/images/saudi.png'),
    },
    {
      Currency: 'Canadian Dollar-CAD',
      Unit: 1,
      Purchase: 3.243,
      Sale: 3.296,
      flag: require('../../assets/images/canada.png'),
    },
    {
      Currency: 'AED-UAE Dirham',
      Unit: 1,
      Purchase: 3.243,
      Sale: 3.296,
      flag: require('../../assets/images/AED.png'),
    },
  ];
  const { colors,dark } = useTheme();
  const modalizeRef = useRef(null);
  const onOpen = () => {
    modalizeRef.current?.open();
    setModal(true);
  };
  const onClose = () => {
    modalizeRef.current?.close();
    setModal(false);
  };
  const modalHandler = (item) => {
    setCurrency(item);
    onClose();
  };
  const [amount, setAmount] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const [modal, setModal] = useState(false);
  const [currency, setCurrency] = useState(Currencies[0]);
  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back>Currency convertor</Title>
        <View style={{ width: '100%', height: '15%' }}></View>
        <InputSmall
          value={amount}
          onChangeText={(value) => setAmount(value)}
          keyboardType={Platform.OS=="android" ? "numeric" : "number-pad"}
        >exp - 50</InputSmall>
        <View>
          <InputSmall editable={false}>Euro - Eur</InputSmall>
          <InputSmall editable={false} onPressIn={onOpen}>
            {currency.Currency}
          </InputSmall>

          <Image
            source={dark ? require('../../assets/icons/convertDark.png') : require('../../assets/icons/convert.png')}
            style={styles.img}
          />
        </View>
        <View style={{ marginTop: 40 }}>
          <Text style={[styles.Text, { color: colors.BlackText }]}>
            Total amount
          </Text>
          <Text style={[styles.TextBig, { color: colors.text }]}>
            {(amount * currency.Purchase).toFixed(2)} {currency.Currency}
          </Text>
        </View>
        <View style={{ width: '100%', height: '5%' }} />
        <View style={[styles.table, { borderColor: colors.subText }]}>
          <View style={styles.tableContent}>
            <View style={styles.firstTitle}>
              <Text style={[styles.firstTitleAlign, { color: colors.text }]}>
                Currency
              </Text>
            </View>
            <View style={styles.secondTitle}>
              <Text style={[styles.SecondTitleAlign, { color: colors.text }]}>
                Unit
              </Text>
              <Text style={[styles.SecondTitleAlign, { color: colors.text }]}>
                Purchase
              </Text>
              <Text style={[styles.SecondTitleAlign, { color: colors.text }]}>
                Sale
              </Text>
            </View>
          </View>
          <CurrencyTableCell
            disabled
            style={{ height: '60%' }}
            item={{
              flag: currency.flag,
              Currency: currency.Currency,
              Unit: currency.Unit,
              Purchase: currency.Purchase,
              Sale: currency.Sale,
            }}
          ></CurrencyTableCell>
        </View>
      </Container>
      <Modalize
        scrollViewProps={{
          showsVerticalScrollIndicator: false,
          showsHorizontalScrollIndicator: false,
          bounces: false,
        }}
        ref={modalizeRef}
        rootStyle={{ backgroundColor: '#2D56B399' }}
        modalHeight={windowHeight * 0.85}
        //adjustToContentHeight={true}
        HeaderComponent={
          <View style={styles.modalizeHeader}>
            <InputSmall>Search Currency</InputSmall>
            <View style={styles.tableContent}>
              <View style={styles.firstTitle}>
                <Text style={[styles.firstTitleAlign, { color: colors.text }]}>
                  Currency
                </Text>
              </View>
              <View style={styles.secondTitle}>
                <Text style={[styles.SecondTitleAlign, { color: colors.text }]}>
                  Unit
                </Text>
                <Text style={[styles.SecondTitleAlign, { color: colors.text }]}>
                  Purchase
                </Text>
                <Text style={[styles.SecondTitleAlign, { color: colors.text }]}>
                  Sale
                </Text>
              </View>
            </View>
          </View>
        }
        modalStyle={[{ backgroundColor: colors.background }, styles.modalStyle]}
        handlePosition="inside"
        handleStyle={{backgroundColor:colors.subText}}
      >
        <View>
          {Currencies.map((item) => (
            <CurrencyTableCell
              onPress={() => {
                modalHandler(item);
              }}
              item={item}
            />
          ))}
          <View
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '50%',
              height: '100%',
              justifyContent: 'space-between',
              flexDirection: 'row',
            }}
          ></View>
        </View>
      </Modalize>
    </View>
  );
}
