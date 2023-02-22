import React,{useState} from 'react';
import { View, Text, TouchableOpacity, Image, TextInput } from 'react-native';
import { Avatar } from 'react-native-elements';
import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function index(props) {
  const { colors } = useTheme();
 
  const { children,label, ...rest } = props;
  return (
    <View style={[styles.option, { backgroundColor: colors.option }]}>
        <View style={styles.label}>
          <Text style={[styles.labelText, { color: colors.text }]}>
            {label}
          </Text>
        </View>
        <TextInput
         {...rest}
          style={styles.textInput}
          placeholder={children}
          
        ></TextInput>
    </View>
  );
}
