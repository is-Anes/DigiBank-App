import React from 'react';
import { View, Text, Image } from 'react-native';
import { Avatar } from 'react-native-elements';
import { useTheme } from '@react-navigation/native';
import styles from './style';
import { useSelector, useDispatch } from 'react-redux';

export default function index(props) {
  const { colors } = useTheme();
  const { children, label, ...rest } = props;
  const user = useSelector((state) => state.kycReducer.user);
  return (
    <View style={[styles.option, { backgroundColor: colors.option }]} {...rest}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {props.avatar && (
          <Avatar rounded source={require('../../assets/icons/male.png')} />
        )}
        <View>
          <Text style={[styles.optionSubText, { color: colors.subText }]}>
            {label}
          </Text>
          <Text style={[styles.optionText, { color: colors.text }]}>
            {children}
          </Text>
        </View>
      </View>
    </View>
  );
}
