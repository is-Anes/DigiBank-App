import React, { useState } from 'react';
import { View, Text, Switch, TouchableOpacity } from 'react-native';
import { Avatar } from 'react-native-elements';
import { useTheme } from '@react-navigation/native';
import styles from './style';
import { useSelector,useDispatch } from 'react-redux';
import { setTheme } from '../../../../store/actions/theme';

export default function index(props) {
  const [isEnabled, setIsEnabled] = useState(false);
  const currentTheme = useTheme();
  const { colors } = useTheme();
  const dispatch = useDispatch()
  const { children, label,toggleSwitch,valueSwitch, ...rest } = props;
  return (
    <TouchableOpacity
      style={[styles.option, { backgroundColor: colors.option }]}
      {...rest}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View
          style={{ flexDirection: 'row', width: '85%', alignItems: 'center' }}
        >
          {props.notification && (
            <Avatar
              rounded
              source={require('../../assets/icons/notification.png')}
            />
          )}
          {props.darkMode && (
            <Avatar rounded source={require('../../assets/icons/dark.png')} />
          )}
          {props.language && (
            <Avatar
              rounded
              source={require('../../assets/icons/language.png')}
            />
          )}
          {props.help && (
            <Avatar
              rounded
              source={require('../../assets/icons/help.png')}
            />
          )}
                    {props.logout && (
            <Avatar
              rounded
              source={require('../../assets/icons/logout.png')}
            />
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
              onValueChange={()=>toggleSwitch()}
              value={valueSwitch}
            />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
