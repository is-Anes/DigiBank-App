import React, { Children } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from "@react-navigation/native";
import styles from './style'
export default function index(props) {
  const { colors } = useTheme();
  const {children,...rest}=props
  return (
    <TouchableOpacity style={[styles.button,{ borderColor:colors.button,borderWidth:1}]} activeOpacity={0.8}  {...rest}>
      <Text style={[styles.buttonText,{color:colors.text}]}> {children} </Text>
    </TouchableOpacity>
  );
}
