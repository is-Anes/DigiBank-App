import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Container from '../../../components/container';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import Title from '../../../components/title';
import styles from './style';

const DATA = [
  { locale: 'Fr', title: 'French' },
  { locale: 'En', title: 'English' },
];

export default function index({ navigation }) {
  const { colors } = useTheme();
  const [language, setlanguage] = useState('fr');
  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back>Language</Title>
        <View style={{ height: '100%', marginTop: 50 }}>
          {DATA.map((item) => (
            <TouchableOpacity
              onPress={() => setlanguage(item?.locale)}
              style={{
                height: 55,
                width: '100%',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Text style={{color:colors.text}}>{item?.title}</Text>
              <BouncyCheckbox
                onPress={() => {
                  setlanguage(item?.locale);
                }}
                disableBuiltInState={true}
                isChecked={language === item?.locale}
                fillColor={colors.text}
                unfillColor="#FFFFFF"
                iconStyle={{ borderColor: colors.subText }}
              />
            </TouchableOpacity>
          ))}
        </View>
      </Container>
    </View>
  );
}
