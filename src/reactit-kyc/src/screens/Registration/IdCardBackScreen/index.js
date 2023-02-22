import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Button from '../../../component/smallButton';
import LottieView from 'lottie-react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useSelector,useDispatch } from 'react-redux';
import { KycRegisterInfos } from '../../../store/actions';
import { useTheme } from "@react-navigation/native";

import styles from './style';

export default function index({ navigation }) {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const buttonHandler=() =>{
    launchImageLibrary(
      {
        mediaType: 'photo',
        includeBase64: false,
        maxHeight: 200,
        maxWidth: 200,
      },
      (response) => {
        dispatch(KycRegisterInfos({backID:response}))
        navigation.navigate('IdCardBackVerification');
      },
      
    )
  }
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.pageHeader}>
        <Text style={[styles.HeaderText,{color:colors.text}]}> Now let's do the same with</Text>
        <Text style={[styles.HeaderText2,{color:colors.text}]}>the back of the card</Text>
        <LottieView
          source={require('../../../assets/images/cardBack.json')}
          style={styles.img}
          autoPlay
          loop={false}
        />
      </View>
      <View style={styles.pageFooter}>
        <Button onPress={() => buttonHandler()}>
          Continue
        </Button>
      </View>
    </View>
  );
}
