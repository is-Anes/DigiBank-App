import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Avatar } from 'react-native-elements';
import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function index(props) {
  const { colors, dark } = useTheme();
  const { children, details, account, settings,passCode,privacy, ...rest } = props;
  return (
    <TouchableOpacity
      style={[styles.option, { backgroundColor: colors.option }]}
      activeOpacity={0.5}
      {...rest}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {props.details && (
          <Image
            style={{width:30,height:30,resizeMode:'contain'}}
            source={dark ? require('../../assets/icons/detailsDark.png') : require('../../assets/icons/details.png')}
          />
        )}
        {props.account && (
          <Image
          style={{width:30,height:30,resizeMode:'contain'}}
            source={ dark ? require('../../assets/icons/bankDark.png') : require('../../assets/icons/bank.png')}
          />
        )}
        {props.settings && (
          <Image
          style={{width:30,height:30,resizeMode:'contain'}}
            source={dark ? require('../../assets/icons/settingsDark.png') : require('../../assets/icons/settings.png')}
          />
        )}
        {props.passCode && (
          <Image
          style={{width:30,height:30,resizeMode:'contain'}}
            source={ dark ? require('../../assets/icons/passCodeDark.png') : require('../../assets/icons/passCode.png')}
          />
        )}
        {props.privacy && (
          <Image
          style={{width:30,height:30,resizeMode:'contain'}}
            source={ dark ? require('../../assets/icons/privacyDark.png') : require('../../assets/icons/privacy.png')}
          />
        )}
        <Text style={[styles.optionText,{color:colors.text}]}>{children}</Text>
        </View>
    </TouchableOpacity>
  );
}
