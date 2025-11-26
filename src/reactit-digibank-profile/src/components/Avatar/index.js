import React from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import { Avatar } from 'react-native-elements';
import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function index(props) {
  const { colors } = useTheme();
  const { children, edit, avatar, ...rest } = props;
  return (
    <View style={[styles.option,{backgroundColor:colors.card}]} activeOpacity={0.5} {...rest}>
      <TouchableOpacity style={{ flexDirection: 'row' }} {...rest}>
        <Avatar size="large" source={avatar} rounded />
        {props.edit && (
          <View
            style={{
              width: 30,
              height: 30,
              borderRadius: 15,
              position: 'absolute',
              backgroundColor: colors.background,
              borderColor:colors.primary,
              borderWidth:1,
              alignItems: 'center',
              justifyContent: 'center',
              bottom: 0,
              right: -10,
            }}
          >
            <Image
              style={styles.img}
              source={require('../../assets/icons/edit.png')}
            />
          </View>
        )}
      </TouchableOpacity>

      <View
        style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}
      >
        <Text style={[styles.profileName, { color: colors.text }]}>
          {children}
        </Text>
      </View>
    </View>
  );
}
