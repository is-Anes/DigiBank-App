import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Container from '../../components/container';
import Option from '../../components/option';
import Title from '../../components/title';
import Avatar from '../../components/Avatar';
import { useSelector } from 'react-redux';
import styles from './style';

export default function index({ navigation }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back>Change You PassCode</Title>
        
      </Container>
    </View>
  );
}
