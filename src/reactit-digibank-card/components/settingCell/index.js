import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function index(props) {
  const [isEnabled, setIsEnabled] = useState(false);
  const currentTheme = useTheme();
  const { colors,dark } = useTheme();
  const [isSelected, setSelection] = useState(false);
  const { children, label, subText, checkBox,image, ...rest } = props;
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);

  return (
    <TouchableOpacity
      style={[styles.option, { backgroundColor: colors.option }]}
      {...rest}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Image
            style={{width:30,height:30,resizeMode:'contain'}}
            source={image} />
        <View style={{ width: '85%', alignItems: 'flex-start' }}>
          <Text style={[styles.optionText, { color: colors.text }]}>
            {children}
          </Text>
          {props.subText && (
            <Text style={[styles.optionSubText, { color: colors.subText }]}>
              {subText}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
