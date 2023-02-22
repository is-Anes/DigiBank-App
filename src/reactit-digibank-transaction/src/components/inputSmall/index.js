import React from 'react';
import { View, Platform, TextInput } from 'react-native';
import { useTheme } from '@react-navigation/native';
import styles from './style';


export default function index(props) {
  const { colors } = useTheme();
  const { children, disabled, ...rest } = props;
  return (
    <TextInput
      style={[styles.option, { backgroundColor: colors.option }]}
      {...rest}
      placeholder={children}
      placeholderTextColor={colors.text}
    ></TextInput>
  );
}
