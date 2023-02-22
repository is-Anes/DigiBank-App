import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Button from '../../../component/smallButton';
import LottieView from 'lottie-react-native';
import { useTheme } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { KycRegisterInfos } from '../../../store/actions';
import styles from './style';

export default function index({ navigation }) {
  const { colors } = useTheme();
  const kyc = useSelector((state) => state.kycReducer.kyc);
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.pageHeader}>
        <Text style={[styles.HeaderText,{color:colors.text}]}>Setup your face ID {kyc?.passCode}</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('RegistrationRecap')}
        >
          <Text style={[styles.SecondaryText,{color:colors.subText}]}>Skip For Now</Text>
        </TouchableOpacity>
        <LottieView
          source={require('../../../assets/images/faceID.json')}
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
