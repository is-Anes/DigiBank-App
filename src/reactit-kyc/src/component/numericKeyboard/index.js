import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from "@react-navigation/native";
import styles from './style';

const numbers = [
  { title: '1' },
  { title: '2' },
  { title: '3' },
  { title: '4' },
  { title: '5' },
  { title: '6' },
  { title: '7' },
  { title: '8' },
  { title: '9' },
  { title: '0' },
  { title: 'x' },
];
export default function index(props) {
  const { colors } = useTheme();
  const { onPress} = props;
  return (
    <View style={styles.container}>
      {numbers.map((item) => (
        <TouchableOpacity style={styles.singleButton} onPress={()=>onPress(item.title)}>
          <Text style={[styles.buttonText,{color:colors.keyboardButtonColor}]}>{item.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
