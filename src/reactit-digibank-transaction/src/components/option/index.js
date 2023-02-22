import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Avatar } from 'react-native-elements';
import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function index(props) {
  const { colors,dark } = useTheme();
  const { children, transfert, beneficiaries, arrow, ...rest } = props;
  return (
    <TouchableOpacity
      style={[styles.option, { backgroundColor: colors.option }]}
      activeOpacity={0.5}
      {...rest}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {props.transfert && (
          <Image
          style={{width:30,height:30,resizeMode:'contain'}}
            source={ dark ?  require('../../assets/icons/transfertDark.png') : require('../../assets/icons/transfert.png')}
          />
        )}

        {props.beneficiaries && (
          <Image
          style={{width:30,height:30,resizeMode:'contain'}}
            source={ dark ? require('../../assets/icons/beneficiariesDark.png') : require('../../assets/icons/beneficiaries.png')}
          />
        )}
        {props.transactions && (
         <Image
         style={{width:30,height:30,resizeMode:'contain'}}
            source={ dark ? require('../../assets/icons/transactionsDark.png') : require('../../assets/icons/transactions.png')}
          />
        )}
        {props.CurrencyConvertor && (
         <Image
         style={{width:30,height:30,resizeMode:'contain'}}
            source={ dark ? require('../../assets/icons/CurrencyConvertorDark.png')  : require('../../assets/icons/CurrencyConvertor.png')}
          />
        )}

        {props.company && (
         <Image
         style={{width:30,height:30,resizeMode:'contain'}} source={require('../../assets/icons/company.png')} />
        )}
                {props.anotherPerson && (
         <Image
         style={{width:30,height:30,resizeMode:'contain'}} source={require('../../assets/icons/anotherPerson.png')} />
        )}

        {props.title && <Text> Test </Text>}
        <Text style={[styles.optionText, { color: colors.text }]}>
          {children}
        </Text>
      </View>
      {props.arrow && (
        <Image
          source={ dark ? require('../../assets/icons/right-arrow-white.png') : require('../../assets/icons/right-arrow.png')}
          style={{ height: 15, width: 15,resizeMode:"contain" }}
        />
      )}
    </TouchableOpacity>
  );
}
