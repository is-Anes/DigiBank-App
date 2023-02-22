import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Button from '../../../component/smallButton';
import LottieView from 'lottie-react-native';
import { useTheme } from "@react-navigation/native";
import styles from './style';

export default function index({ navigation }) {
  const { colors } = useTheme();
  return (
    <View style={{flex: 1 }}>
      <View style={styles.pageHeader}>
        <Text style={[styles.HeaderText,{color:colors.text}]}>Scan your finger print</Text>
        <TouchableOpacity onPress={() => navigation.navigate('profilePic')}>
          <Text style={[styles.SecondaryText,{color:colors.subText}]}>Skip For Now</Text>
        </TouchableOpacity>
        <LottieView
          source={require('../../../assets/images/fingerPrint.json')}
          style={styles.img}
          autoPlay
          loop={true}
        />
      </View>
      <View style={styles.pageFooter}>
        <Button onPress={() => navigation.navigate('RegistrationRecap')}>
          Continue
        </Button>
      </View>
    </View>
  );
}
