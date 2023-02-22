import React, { useState } from 'react';
import { View, Text, Switch, TouchableOpacity } from 'react-native';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function index(props) {
  const [isEnabled, setIsEnabled] = useState(false);
  const currentTheme = useTheme();
  const { colors } = useTheme();
  const [isSelected, setSelection] = useState(false);
  const { children, label, subText, checkBox, ...rest } = props;
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);

  return (
    <TouchableOpacity
      style={[styles.option, { backgroundColor: colors.option }]}
      {...rest}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ width: '85%', alignItems: 'flex-start' }}>
        {props.subText && (
            <Text style={[styles.optionSubText, { color: colors.subText }]}>
              {subText}
            </Text>
          )}
          <Text style={[styles.optionText, { color: colors.text }]}>
            {children}
          </Text>
     
        </View>
        <View style={{ width: '10%' }}>
          {props.switch && (
            <Switch
              trackColor={{ false: '#767577', true: colors.primary }}
              thumbColor={isEnabled ? colors.background : '#f4f3f4'}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleSwitch}
              value={isEnabled}
            />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
