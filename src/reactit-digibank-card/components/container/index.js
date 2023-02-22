import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from "@react-navigation/native";
import styles from './style'

export default function index(props) {
  const { colors } = useTheme();
    const {children,style}=props
  return (
    <View style={[styles.header,{backgroundColor:colors.headerBackGround}]}>
      <View style={[styles.content,style,{backgroundColor:colors.background}]}>
          {children}
      </View>
    </View>
  );
}
