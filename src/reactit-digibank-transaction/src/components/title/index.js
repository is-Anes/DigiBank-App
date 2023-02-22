import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useTheme, useNavigation } from '@react-navigation/native';
import styles from './style';

export default function index(props) {
  const { children, ...rest} = props;
  const { colors,dark } = useTheme();
  const navigation = useNavigation();
  return (
    <View style={styles.textAlign}>
      {props.back && (
        <TouchableOpacity style={styles.exitIcon} {...rest} onPress={()=>navigation.goBack()}>
          <Image
            style={styles.exitIcon}
            source={dark ? require('../../assets/icons/exitDark.png') : require('../../assets/icons/exit.png')}
          />
        </TouchableOpacity>
      )}
      <Text style={[styles.textStyle, { color: colors.text }]}>{children}</Text>
    </View>
  );
}
