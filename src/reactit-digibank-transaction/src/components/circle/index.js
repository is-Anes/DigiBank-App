import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function index(props) {
    const { colors } = useTheme();
    const {children} = props;
  return (
    <View
      style={[styles.Stick,{backgroundColor:colors.primary}]}
    >
      <View style={[styles.circle,{backgroundColor:colors.card,borderColor:colors.primary}]}>
        <Text style={{alignSelf:'center',color:colors.primary}}>{children}</Text>
      </View>
    </View>
  );
}
