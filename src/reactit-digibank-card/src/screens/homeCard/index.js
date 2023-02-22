import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { Portal } from 'react-native-portalize';
import { useTheme } from '@react-navigation/native';
import { Modalize } from 'react-native-modalize';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import axios from 'axios';
import moment from 'moment';
import { useSelector, useDispatch } from 'react-redux';

import Card from '../../../components/card';
import Container from '../../../components/container';
import Title from '../../../components/title';
import SettingCell from '../../../components/settingCell';
import CardInfo from '../../../components/cardInfo';
import SmallButton from '../../../components/smallButton';

import styles from './style';
import { setCard, updateCard } from '../../store/actions';
import { Platform } from 'react-native';
import constant from '../../utility/constant';

const windowWidth = Dimensions.get('window').width;

export default function index({ navigation }) {
  const { colors,dark } = useTheme();
  const dispatch = useDispatch();
  const modalizeRef = useRef();
  const addCard = useRef();
  const carouselRef = useRef();
  const [activeSlide, setActiveSlide] = useState(0);
  const user = useSelector((state) => state.kycReducer.user);
  const account = useSelector((state) => state.accountReducer.account);
  const cards = useSelector((state) => state.cardReducer.cards);
  const [loader, setLoader] = useState(false);
  const toggleSwitch = () => {
    setIsEnabled((previousState) => !previousState);
  };
  const [isEnabled, setIsEnabled] = useState(false);
  const [firstClicked, setFirstClicked] = useState(false);

  useEffect(() => {
    getCardsByAccount();
  }, []);

  const onOpen = () => {
    modalizeRef.current?.open();
  };
  const onClose = () => {
    modalizeRef.current?.close();
    setFirstClicked(false);
  };
  const onOpenAddCard = () => {
    addCard.current?.open();
  };
  const onCloseAddCard = () => {
    addCard.current?.close();
  };

  const _renderItem = ({ item, index }) => {
    const dateAfterConvert = moment(item.dateExp).format('MM/YY');
    return index === cards.length - 1 ? (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => onOpenAddCard()}
        style={{ alignItems: 'center' }}
      >
        <Image
          source={require('../../../assets/addCard.png')}
          style={styles.ImgAddCard}
        />
        <Text style={{ color: colors.subText, marginBottom: 30 }}>
          Add Cards to your account
        </Text>
      </TouchableOpacity>
    ) : (
      <View>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onOpen({ item, index })}
        >
          {item?.status ? (
            <Card
              cardName={item?.cardName}
              type={
                item?.cardPlan === 'standard' ? item?.cardPlan : item?.color
              }
              owner={user?.firstName + ' ' + user?.lastName}
              Number={item.cardNumber}
              cvv={item.cvv}
              expDate={dateAfterConvert}
            />
          ) : (
            <View>
              <Card
                freezed
                cardName={item?.cardName}
                type={
                  item?.cardPlan === 'standard' ? item?.cardPlan : item?.color
                }
                owner={user?.firstName + ' ' + user?.lastName}
                Number={item.cardNumber}
                cvv={item.cvv}
                expDate={dateAfterConvert}
              />
            </View>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  const deleteCardHandlerFirst = () => {
    setFirstClicked(true);
    setTimeout(() => {
      setFirstClicked(false);
    }, 5000);
  };

  const deleteCardHandler = async () => {
    setLoader(true);
    await axios
      .delete(`${constant.BASE_URL}${constant.PREFIX_URL_ACCOUNT}${constant.REMOVE_CARD}${account?.ID}`, {
        params: {
          index: activeSlide,
        },
      })
      .then(async (AccountResponse) => {
        if (AccountResponse.status === 200) {
          dispatch(setCard([...AccountResponse.data.card, {}]));
          setLoader(false);
          onClose();
        }
      });
  };

  const getCardsByAccount = async () => {
    await axios
      .get(`${constant.BASE_URL}${constant.PREFIX_URL_ACCOUNT}${constant.GET_CARDS_BY_ACCOUNT}${account?.ID}`)
      .then(async (AccountResponse) => {
        if (AccountResponse.status === 200) {
          dispatch(setCard([...AccountResponse.data.card, {}]));
        }
      });
  };

  const settingsBtnHandler = () => {
    navigation.navigate('cardSettings', {
      cardToEdit: {
        index: activeSlide,
      },
    });
  };
  const freezCardHandler = async () => {
    setLoader(true);
    await axios
      .post(`${constant.BASE_URL}${constant.PREFIX_URL_ACCOUNT}${constant.FREEZ_CARD}/${account?.ID}`, {
        index: activeSlide,
        status: !cards[activeSlide].status,
        type: cards[activeSlide].type,
      })
      .then(async (AccountResponse) => {
        if (AccountResponse.status === 200) {
          dispatch(updateCard(!cards[activeSlide].status, activeSlide));
          setLoader(false);
          onClose();
        }
      });
  };

  return (
    <View>
      <Container style={{padding:0}}>
        <Title>Cards</Title>
        {cards.length == 1 ? (
          <View
            style={{
              flex: 1,
              marginTop: 5,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Image
              source={require('../../../assets/noCards.png')}
              style={styles.ImgEmpty}
            />
            <Text style={[styles.bottomCardsText, { color: colors.text }]}>
              Add Cards to your Bank account
            </Text>
            <Text style={{ color: colors.subText }}>
              so you can manage them from here
            </Text>
            <SmallButton onPress={() => onOpenAddCard()}>Add Card</SmallButton>
          </View>
        ) : (
          <View style={{ marginTop: 5 }}>
            <Carousel
              layout={Platform.OS === "ios" ?'stack' : 'default'}
              layoutCardOffset={14}
              ref={carouselRef}
              data={cards}
              renderItem={_renderItem}
              sliderWidth={windowWidth}
              itemWidth={windowWidth-windowWidth*.1}
              onSnapToItem={(index) => setActiveSlide(index)}
            />

            <Pagination
              dotsLength={cards.length}
              activeDotIndex={activeSlide}
              containerStyle={{
                justifyContent: 'center',
              }}
              dotStyle={{
                width: 10,
                height: 10,
                borderRadius: 5,
                marginHorizontal: 8,
                backgroundColor: colors.subText,
              }}
              inactiveDotStyle={{
                backgroundColor: colors.subText,
              }}
              inactiveDotOpacity={0.4}
              inactiveDotScale={0.6}
              animatedDuration={150}
            />
            {activeSlide !== cards.length - 1 && (
              <View style={{ height: '55%',paddingLeft:20,paddingRight:20 }}>
                <Text
                  style={[styles.cardSettingsLabel, { color: colors.text }]}
                >
                  Card Settings
                </Text>
                <SettingCell
                  image={dark ? require('../../../assets/cvvDark.png') :  require('../../../assets/cvv.png')}
                  onPress={() => navigation.navigate('securityScreen')}
                  subText="Manage your card's security settings"
                >
                  PinCode and Security
                </SettingCell>
                <SettingCell
                 image={dark ? require('../../../assets/settingsDark.png') :  require('../../../assets/settings.png')}
                  onPress={() => settingsBtnHandler()}
                  subText="Manage your card's security settings"
                >
                  Settings
                </SettingCell>
              </View>
            )}
          </View>
        )}
        <Portal>
          <Modalize
            ref={modalizeRef}
            overlayStyle={{ backgroundColor: `${colors.primary}99` }}
            modalStyle={[
              ,
              styles.modalStyle,
              { backgroundColor: colors.background },
            ]}
            handlePosition="inside"
            adjustToContentHeight={true}
            HeaderComponent={() => (
              <View style={styles.modalContentStyle}>
                <Text style={{ color: colors.subText }}>Card Details</Text>
              </View>
            )}
          >
            <View style={{ paddingBottom: 25 }}>
              {loader && <ActivityIndicator size="large" />}
              <CardInfo subText="Benefeciary name">
                {user?.firstName} {user?.lastName}
              </CardInfo>
              <CardInfo subText="IBAN">{account?.IBAN}</CardInfo>
              {cards[activeSlide]?.type === 'Virtual' && (
                <CardInfo subText="Card's sub-balance">
                  {cards[activeSlide]?.balance} DT
                </CardInfo>
              )}
              <CardInfo onPress={() => freezCardHandler()}>
                {cards[activeSlide]?.status ? 'Freez Card' : 'Unfreez Card'}
              </CardInfo>
              {!firstClicked ? (
                <CardInfo onPress={() => deleteCardHandlerFirst()}>
                  Delete Card
                </CardInfo>
              ) : (
                <TouchableOpacity
                  onPress={() => deleteCardHandler()}
                  style={[
                    styles.confirmDelete,
                    {
                      borderColor: 'red',
                      borderWidth: 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}
                >
                  <Text
                    style={{
                      fontSize: 18,
                      marginLeft: 10,
                      fontWeight: '600',
                      color: 'red',
                    }}
                  >
                    Confirm Delete
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </Modalize>
        </Portal>
        <Portal>
          <Modalize
            ref={addCard}
            overlayStyle={{ backgroundColor: `${colors.primary}99` }}
            adjustToContentHeight={true}
            modalStyle={[
              { backgroundColor: colors.background },
              styles.modalStyle,
            ]}
            handlePosition="inside"
            HeaderComponent={() => (
              <View style={styles.modalContentStyle}>
                <Text style={{ color: colors.subText }}>Order Card</Text>
              </View>
            )}
          >
            <View style={{ paddingBottom: 25, alignItems: 'center' }}>
              {!cards.some((item) => item.type === 'Physical') && (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => {
                    navigation.navigate('PhysicalOrder'), onCloseAddCard();
                  }}
                  style={{ alignItems: 'center', borderBottomWidth: 1 }}
                >
                  <Image
                    source={require('../../../assets/pysical.png')}
                    style={styles.ImgModulizePhysical}
                  />
                  <Text style={{ color: colors.subText, marginBottom: 30 }}>
                    Order a physical card
                  </Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  navigation.navigate('VirtualOrder'), onCloseAddCard();
                }}
                style={{ alignItems: 'center', marginTop: 15 }}
              >
                <Image
                  source={require('../../../assets/virtual.png')}
                  style={styles.ImgModulizevirtual}
                />
                <Text style={{ color: colors.subText, marginTop: 20 }}>
                  Order a Virtual card
                </Text>
              </TouchableOpacity>
            </View>
          </Modalize>
        </Portal>
      </Container>
    </View>
  );
}
