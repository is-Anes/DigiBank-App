import React from 'react';
import { View, Text } from 'react-native';
// import { Avatar } from 'react-native-paper';
import { useTheme } from '@react-navigation/native';
import { Avatar } from 'react-native-elements';
import { useSelector, useDispatch } from 'react-redux';
import styles from './style';

export default function index(props) {
  const { colors } = useTheme();
  const { item } = props;
  const user = useSelector((state) => state.kycReducer.user);
  return (
    <View style={[styles.option, { backgroundColor: colors.option }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Avatar
          rounded
          source={{
            uri:
            user?.id === item?.idReceiver
            ? 
            item?.avatarSender !== "" 
            ? item?.avatarSender 
            : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQexHup9qKL31A1C3jrBBSzgH8T5y0tRFHUokh290s84Y4GBZs4pHZTtYbDrygFeixKpOs&usqp=CAU'
            
            : 
            item?.avatarReceiver !== "" 
            ? item?.avatarReceiver : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQexHup9qKL31A1C3jrBBSzgH8T5y0tRFHUokh290s84Y4GBZs4pHZTtYbDrygFeixKpOs&usqp=CAU'
     
          }}
        />
        <Text style={[styles.optionText, { color: colors.text }]}>
          {user?.id === item?.idReceiver
            ? item?.firstNameSender
            : item?.firstNameReceiver}{' '}
          {user?.id === item?.idReceiver
            ? item?.lastNameSender
            : item?.lastNameReceiver}
        </Text>
      </View>
      <Text style={{ color: colors.subText, fontSize: 15, fontWeight: 'bold' }}>
        {user?.id === item?.idReceiver ? '+' : '-'} {item?.amountTransaction} DT
      </Text>
    </View>
  );
}
