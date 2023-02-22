import React from 'react';
import { View, Text, Image } from 'react-native';
import Button from '../../../component/smallButton';
import { useTheme } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import styles from './style';

export default function index({ navigation }) {
  const { colors } = useTheme();
  const kyc = useSelector((state) => state.kycReducer.kyc);
  return (
    <View style={[styles.BigView, { backgroundColor: colors.background }]}>
      <View style={styles.pageHeader}>
        <View style={[{ backgroundColor: colors.card }, styles.img]}>
          <Text style={[styles.HeaderText, { color: colors.text }]}>
            Good enough ?
          </Text>
          <Image
            style={{
              height: '100%',
              width: '95%',
              borderBottomLeftRadius: 3,
              borderBottomRightRadius: 3,
              borderTopLeftRadius: 3,
              borderTopRightRadius: 3,
              resizeMode: 'contain',
            }}
            source={{ uri: kyc?.backID?.uri }}
          />
        </View>
      </View>
      <View style={styles.pageFooter}>
        <Button onPress={() => navigation.navigate('IdCardBack')}>
          Retake
        </Button>
        <Button onPress={() => navigation.navigate('profilePic')}>
          Continue
        </Button>
      </View>
    </View>
  );
}
