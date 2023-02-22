import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Button from '../../../component/smallButton';
import LottieView from 'lottie-react-native';
import { useTheme } from "@react-navigation/native";
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useSelector,useDispatch } from 'react-redux';
import { KycRegisterInfos } from '../../../store/actions';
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
        cameraType:'front'
      },
      (response) => {
        dispatch(KycRegisterInfos({facePhoto:response}))
        navigation.navigate('SelfieVerification');
      },
      
    )
  }
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.pageHeader}>
        <Text style={[styles.HeaderText,{color:colors.text}]}>
          Snap a selfie to verify your identity
        </Text>
        <Text style={[styles.SecondaryText,{color:colors.subText}]}>
          follow the instructions alongside
        </Text>
        <TouchableOpacity activeOpacity={8}>
          <LottieView
            source={require('../../../assets/images/profilePic.json')}
            style={styles.img}
            autoPlay
            loop={true}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.pageFooter}>
        <Button onPress={() => buttonHandler()}>
          Continue
        </Button>
      </View>
    </View>
  );
}
