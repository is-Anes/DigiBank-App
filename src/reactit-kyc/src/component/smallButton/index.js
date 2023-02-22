import React, { Children } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from "@react-navigation/native";
import styles from './style'
export default function index(props) {
  const { colors } = useTheme();
  const {children,styleBtn,...rest}=props
  return (
    <TouchableOpacity style={[styles.button,{ backgroundColor:colors.button},styleBtn]} activeOpacity={0.8}  {...rest}>
      <Text style={styles.buttonText}> {children} </Text>
    </TouchableOpacity>
  );
}
