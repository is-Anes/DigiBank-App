import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView,Image } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Container from '../../components/container';
import Title from '../../components/title';
import TransactionHistoryCard from '../../components/transactionHistoryCard';
import Skeleton from '../../components/skeletonPlaceHolder';
import styles from './style';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { setTransaction } from '../../store/actions/transaction';
import constant from '../../utility/constant';

export default function index() {
  const { colors } = useTheme();
  const account = useSelector((state) => state.accountReducer.account);
  const transactions = useSelector(
    (state) => state.transactionReducer.transactions
  );
  const [isLoading, setisLoading] = useState(true);
  const [isEmpty, setisEmpty] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    axios
      .get(
        `${constant.BASE_URL}${constant.PREFIX_URL_TRANSACTION}${constant.GET_TRANSACTION_BY_ACCOUNT_NUMBER}${account?.ID}`
      )
      .then(async (response) => {
        if (response.status === 200) {
          dispatch(setTransaction(response.data));
          setisLoading(false);
          setisEmpty(response.data.length === 0);
        }
      })
      .catch((e) => setisLoading(false));
  }, []);
  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back>Transactions</Title>
        <Text style={[styles.subTitle, { color: colors.subText }]}>
          History of all transactions
        </Text>
        <View style={{ flex: 1, marginTop: 30 }}>
          <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
            {!isLoading || transactions.length > 0 ? (
              transactions?.map((item) => (
                <TransactionHistoryCard item={item} />
              ))
            ) : (
              <Skeleton />
            )}
            {isEmpty && (
              <View
                style={{
                  flex: 1,
                  marginTop: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Image
                  source={require('../../assets/images/noTransactions.png')}
                  style={styles.ImgEmpty}
                />
                <Text style={[styles.bottomCardsText, { color: colors.text }]}>
                  No Transactions were made till now
                </Text>
                <Text style={{ color: colors.subText }}>
                  when you do, you'll find it here
                </Text>
              </View>
            )}
          </ScrollView>
        </View>
      </Container>
    </View>
  );
}
