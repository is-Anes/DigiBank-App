import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  Dimensions,
  FlatList,
  Image,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import Container from '../../components/container';
import Title from '../../components/title';
import faker from 'faker';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { setBeneficiaries } from '../../store/actions/beneficiaries';
import Constant from "../../utility/constant"

faker.seed(10);
import styles from './style';

export default function index({ navigation }) {
  const dispatch = useDispatch();
  const onOpen = () => {
    modalizeRef.current?.open();
    setModal(true);
  };
  const account = useSelector((state) => state.accountReducer.account);
  const beneficiaries = useSelector(
    (state) => state.beneficiariesReducer.beneficiaries
  );
  useEffect(() => {
    axios
      .get(
        `${Constant.BASE_URL}${Constant.PREFIX_URL}${Constant.GET_BENEFICIARIES_BY_ACCOUNT_ID}${account?.ID}`
      )
      .then(async (response) => {
        if (response.status === 200) {
          dispatch(setBeneficiaries(response.data[0].beneficiariesDetials));
        }
      })
      .catch((e) => setisLoading(false));
  }, []);
  const [modal, setModal] = useState(false);
  const modalizeRef = useRef(null);
  const { colors } = useTheme();

  const SPACING = 20;
  const AVATAR_SIZE = 70;
  const ITEM_SIZE = AVATAR_SIZE + SPACING * 3;

  const scrollY = React.useRef(new Animated.Value(0)).current;
  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back> Your beneficiaries </Title>

        <View style={{ flex: 1, marginTop: 30 }}>
          {beneficiaries.length == 0 ? (
            <View
              style={{
                flex: 1,
                marginTop: 5,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Image
                source={require('../../assets/images/emptyBenef.png')}
                style={styles.ImgEmpty}
              />
              <Text style={[styles.bottomCardsText, { color: colors.text }]}>
                You have no beneficiaries for now !
              </Text>
              <Text style={{ color: colors.subText }}>
                Transfert money so they can be added automatically
              </Text>
            </View>
          ) : (
            <Animated.FlatList
              data={beneficiaries}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              onScroll={Animated.event(
                [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                { useNativeDriver: true }
              )}
              keyExtractor={(item) => item.key}
              renderItem={({ item, index }) => {
                const inputRange = [
                  -1,
                  0,
                  ITEM_SIZE * index,
                  ITEM_SIZE * (index + 2),
                ];
                const opacityInputRange = [
                  -1,
                  0,
                  ITEM_SIZE * index,
                  ITEM_SIZE * (index + 1),
                ];
                const scale = scrollY.interpolate({
                  inputRange,
                  outputRange: [1, 1, 1, 0],
                });
                const opacity = scrollY.interpolate({
                  inputRange: opacityInputRange,
                  outputRange: [1, 1, 1, 0],
                });
                return (
                  <Animated.View
                    style={{ paddingLeft: 5, paddingRight: 5, width: '100%' }}
                  >
                    <TouchableOpacity
                      style={[
                        styles.card,
                        {
                          padding: SPACING,
                          marginBottom: SPACING,
                          opacity,
                          transform: [{ scale }],
                          backgroundColor: colors.card,
                        },
                      ]}
                      activeOpacity={0.7}
                      onPress={onOpen}
                    >
                      <Image
                        source={{ uri: item.avatar }}
                        style={{
                          width: AVATAR_SIZE,
                          height: AVATAR_SIZE,
                          borderRadius: AVATAR_SIZE,
                          marginRight: SPACING / 2,
                        }}
                      />
                      <Animated.View>
                        <Text
                          style={[styles.cardTitle, { color: colors.text }]}
                        >
                          {item.firstName} {item.lastName}
                        </Text>
                        <Text
                          style={[
                            styles.cardAccountNumber,
                            { color: colors.subText },
                          ]}
                        >
                          end with{' '}
                          {item.accountNumber.substring(
                            item.accountNumber.length - 3,
                            item.accountNumber.length
                          )}
                        </Text>
                        <Text
                          style={[
                            styles.cardAccountNumber,
                            { color: colors.text },
                          ]}
                        >
                          {item.bank}
                        </Text>
                      </Animated.View>
                    </TouchableOpacity>
                  </Animated.View>
                );
              }}
            />
          )}
        </View>
      </Container>
    </View>
  );
}
