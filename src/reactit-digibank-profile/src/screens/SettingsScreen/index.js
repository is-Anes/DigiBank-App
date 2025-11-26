import React, { useState, useRef } from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Container from '../../components/container';
import LargeButton from '../../components/largeButton';
import LargeButtonOutLined from '../../components/LargeButtonOutLined';
import SettingCell from '../../components/settingCell';
import Title from '../../components/title';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LoggedUsedInfo } from '../../../../reactit-kyc/src/store/actions';
import { useDispatch, useSelector } from 'react-redux';
import { Modalize } from 'react-native-modalize';
import VersionNumber from 'react-native-version-number'
import styles from './style';
import { setTheme } from '../../../../store/actions/theme';

export default function index({ navigation }) {
  const onOpen = () => {
    modalizeRef.current?.open();
  };
  const dispatch = useDispatch();
  const modalizeRef = useRef(null);
  const { colors } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const dark = useSelector((state) => state.themeReducer.dark);
  const logoutHandler = async () => {
    await AsyncStorage.removeItem('@stored_User');
    dispatch(LoggedUsedInfo(null));
    setModalVisible(!modalVisible);
  };

  const toggleThemeHandler = async () => {
    dispatch(setTheme(!dark));
    await AsyncStorage.setItem('theme', JSON.stringify(!dark));
  };
  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back>Settings</Title>
        <View style={{ height: '100%', marginTop: 50 }}>
          <SettingCell
            disabled={true}
            notification
            switch
            toggleSwitch={() => console.warn('notif')}
            valueSwitch={false}
          >
            Notification
          </SettingCell>
          <SettingCell
            disabled={true}
            darkMode
            switch
            toggleSwitch={() => toggleThemeHandler()}
            valueSwitch={dark}
          >
            Dark Mode
          </SettingCell>
          <SettingCell language onPress={() => navigation.navigate('Language')}>
            Language
          </SettingCell>
          <SettingCell help>Help and support</SettingCell>
          <SettingCell logout onPress={() => onOpen()}>
            Logout
          </SettingCell>
          <SettingCell disabled>{VersionNumber.appVersion}</SettingCell>
        </View>
      </Container>
      <Modalize
        ref={modalizeRef}
        overlayStyle={{ backgroundColor: `${colors.primary}99` }}
        handleStyle={{ backgroundColor: colors.handleStyle }}
        adjustToContentHeight={true}
        HeaderComponent={
          <View style={styles.modalizeHeader}>
            <Text style={[styles.modalizeHeaderText, { color: colors.text }]}>
              Confirm logout?
            </Text>
          </View>
        }
        modalStyle={[styles.modalStyle, { backgroundColor: colors.background }]}
        handlePosition="inside"
      >
        <View style={styles.modalContentStyle}>
          <LargeButton onPress={()=>logoutHandler()}> Confirm </LargeButton>
          <LargeButtonOutLined> Confirm </LargeButtonOutLined>
        </View>
      </Modalize>
    </View>
  );
}
