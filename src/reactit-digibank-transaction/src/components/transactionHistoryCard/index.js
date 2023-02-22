import React from 'react';
import { View, Text } from 'react-native';
import TransactionTimeLine from '../TransactionTimeLine';
import Circle from '../circle';
import { useTheme } from '@react-navigation/native';
import moment from 'moment'

import styles from './style';

export default function index(props) {
  const { item } = props;
  const { colors } = useTheme();
  return (
    <View style={styles.card}>
      <Text style={[styles.date, { color: colors.subText }]}>{moment(item?.date).calendar()}</Text>
     {item?.transactionDetails?.map((item,index)=>(
       <View style={styles.cardPosition}>
        <Circle>{index+1}</Circle>
        <TransactionTimeLine item={item} />
      </View>
     ))} 
    </View>
  );
}
