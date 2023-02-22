import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import Container from '../../../components/container';
import Title from '../../../components/title';
import LargeButton from '../../../components/largeButton';
import EditProfile from '../../../components/EditProfile';
import { useTheme } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { setCard } from '../../store/actions';
import constant from '../../utility/constant';

export default function index({ navigation, route }) {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.kycReducer.user);
  const account = useSelector((state) => state.accountReducer.account);
  const [address, setAddress] = useState(user?.address);
  const [loading, setloading] = useState(false);
  const { orderCard } = route.params;

  const buttonHandler = () => {
    setloading(true);
    axios
      .post(
        `${constant.BASE_URL}${constant.PREFIX_URL_ACCOUNT}${constant.ADD_PHYSICAL_CARD}${account?.ID}`,
        {
          dateExp: '2021-09-01T16:56:18.673+00:00',
          onlinePayment: true,
          status: true,
          cardPlan: orderCard.type,
          atm: true,
          tpe: true,
          color: orderCard.color,
          deliveryAddress: address,
          deliveryType: orderCard.delivery,
        }
      )
      .then((response) => {
        if (response.status === 200) {
           dispatch(setCard([...response.data.card,{}]))
          setloading(false);
          navigation.navigate('cardHome');
        }
      })
      .catch((e) => console.warn(e));
  };
  return (
    <View>
      <Container>
        <Title back>Delivery address</Title>
        <EditProfile label="Full name" value={user?.firstName} />
        <EditProfile label="Phone number" value={user?.phoneNumber} />
        <EditProfile
          label="Address"
          value={address}
          onChangeText={(value) => setAddress(value)}
        >
          sousse,Tunisia
        </EditProfile>
        <LargeButton
          onPress={() => {
            buttonHandler();
          }}
        >
          Confirme
        </LargeButton>
        {loading && <ActivityIndicator size="large" color={colors.text} />}
      </Container>
    </View>
  );
}
