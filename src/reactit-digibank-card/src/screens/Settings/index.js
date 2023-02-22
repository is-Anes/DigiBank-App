import React, { useState, useRef, useEffect } from 'react';
import { View, Switch, TouchableOpacity, Text, Image } from 'react-native';
import Card from '../../../components/card';
import Container from '../../../components/container';
import Title from '../../../components/title';
import ModalizeTrue from '../../../components/modalizeTrue';
import LottieView from 'lottie-react-native';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import LargeButton from '../../../components/largeButton';
import { useTheme } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { Modalize } from 'react-native-modalize';
import { Portal } from 'react-native-portalize';
import axios from 'axios';
import { BarIndicator } from 'react-native-indicators';
import constant from '../../utility/constant';
import styles from './style';

export default function index({ navigation, route }) {
  const { cardToEdit } = route.params;
  const cards = useSelector((state) => state.cardReducer.cards);
  const account = useSelector((state) => state.accountReducer.account);
  const { colors } = useTheme();
  const [location, setLocation] = useState(true);
  const [magnetic, setMagnetic] = useState(cards[cardToEdit.index]?.tpe);
  const [atm, setATM] = useState(cards[cardToEdit.index]?.atm);
  const [online, setOnline] = useState(cards[cardToEdit.index]?.onlinePayment);
  const [isEnabled, setIsEnabled] = useState(false);
  const [loader, setloader] = useState(false);

  const hadlerSuccess = () => {
    modalizeRefSuccess.current?.open();
    setloader(false)
  };
  const hadlerError = () => {
    modalizeRef.current?.open();
    setloader(false)
  };
  const modalizeRefSuccess = useRef(null);
  const modalizeRef = useRef(null);
  const btnHandler =async () => {
    setloader(true);
    await axios
      .post(`${constant.BASE_URL}${constant.PREFIX_URL_ACCOUNT}${constant.UPDATE_CARD_SETTINGS}${account?.ID}`, {
        index: cardToEdit.index,
        atm: atm,
        type: cards[cardToEdit.index]?.type,
        tpe:magnetic,
        onlinePayment:online
      })
      .then(async (AccountResponse) => {
        if (AccountResponse.status === 200) {
          hadlerSuccess();
        }
      }).catch((e) => hadlerError());
    
  };

  return (
    <View>
      <Container>
        <Title back>Cards settings</Title>
        {cards[cardToEdit.index]?.status ? (
          <View style={{ height: '80%' }}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => {
                setLocation(!location);
              }}
              style={[styles.option, { backgroundColor: colors.card }]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: '90%', alignItems: 'flex-start' }}>
                  <Text style={[styles.text, { color: colors.text }]}>
                    Use Location
                  </Text>
                  <Text style={[styles.subText, { color: colors.subText }]}>
                    help us keep in track of where you are to help you in case
                    of lost !
                  </Text>
                </View>
                <View style={{ width: '8%' }}>
                  <BouncyCheckbox
                    onPress={() => {
                      setLocation(!location);
                    }}
                    disableBuiltInState={true}
                    isChecked={location}
                    fillColor={colors.text}
                    unfillColor="#FFFFFF"
                    iconStyle={{ borderColor: colors.subText }}
                  />
                </View>
              </View>
            </TouchableOpacity>
            {cards[cardToEdit.index]?.type === 'Physical' && (
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => {
                  setMagnetic(!magnetic);
                }}
                style={[styles.option, { backgroundColor: colors.card }]}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ width: '90%', alignItems: 'flex-start' }}>
                    <Text style={[styles.text, { color: colors.text }]}>
                      Magnetic Payment
                    </Text>
                    <Text style={[styles.subText, { color: colors.subText }]}>
                      activate/deactivate magnetic payment
                    </Text>
                  </View>
                  <View style={{ width: '8%' }}>
                    <BouncyCheckbox
                      onPress={() => {
                        setMagnetic(!magnetic);
                      }}
                      disableBuiltInState={true}
                      isChecked={magnetic}
                      fillColor={colors.text}
                      unfillColor="#FFFFFF"
                      iconStyle={{ borderColor: colors.subText }}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            )}
            {cards[cardToEdit.index]?.type === 'Physical' && (
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => {
                  setATM(!atm);
                }}
                style={[styles.option, { backgroundColor: colors.card }]}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ width: '90%', alignItems: 'flex-start' }}>
                    <Text style={[styles.text, { color: colors.text }]}>
                      ATM withdrawals
                    </Text>
                    <Text style={[styles.subText, { color: colors.subText }]}>
                      turn on/off ATM withdrawals
                    </Text>
                  </View>
                  <View style={{ width: '8%' }}>
                    <BouncyCheckbox
                      onPress={() => {
                        setATM(!atm);
                      }}
                      disableBuiltInState={true}
                      isChecked={atm}
                      fillColor={colors.text}
                      unfillColor="#FFFFFF"
                      iconStyle={{ borderColor: colors.subText }}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => {
                setOnline(!online);
              }}
              style={[styles.option, { backgroundColor: colors.card }]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: '90%', alignItems: 'flex-start' }}>
                  <Text style={[styles.text, { color: colors.text }]}>
                    Online transactions
                  </Text>
                  <Text style={[styles.subText, { color: colors.subText }]}>
                    turn on/off online transactions/purchases
                  </Text>
                </View>
                <View style={{ width: '8%' }}>
                  <BouncyCheckbox
                    onPress={() => {
                      setOnline(!online);
                    }}
                    disableBuiltInState={true}
                    isChecked={online}
                    fillColor={colors.text}
                    unfillColor="#FFFFFF"
                    iconStyle={{ borderColor: colors.subText }}
                  />
                </View>
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          <View
            style={{
              flex: 1,
              marginTop: 5,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Image
              source={require('../../../assets/freezCard.png')}
              style={styles.ImgEmpty}
            />
            <Text style={[styles.bottomCardsText, { color: colors.text }]}>
              Card freezed, all updates are disabled
            </Text>
            <Text style={{ color: colors.subText }}>
              unfreez it so you can update it's settings
            </Text>
          </View>
        )}
        {cards[cardToEdit.index]?.status && (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.button }]}
            activeOpacity={0.8}
            onPress={() => btnHandler()}
            disabled={loader}
          >
            {loader ? (
              <BarIndicator color="white" size={20} count={3} />
            ) : (
              <Text style={styles.buttonText}> Update card </Text>
            )}
          </TouchableOpacity>
        )}
        <ModalizeTrue modalizeRef={modalizeRefSuccess} type="success" onClosed={() => navigation.navigate('main')}>you're good to go </ModalizeTrue>
        <ModalizeTrue modalizeRef={modalizeRef} type="error" >galet </ModalizeTrue>
      </Container>
    </View>
  );
}
