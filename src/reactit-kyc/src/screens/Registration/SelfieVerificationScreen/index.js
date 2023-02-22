import React from 'react';
import { View, Text, Image } from 'react-native';
import Button from '../../../component/smallButton';
import { CommonActions } from '@react-navigation/native';
import { useTheme } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import styles from './style';
import { Avatar } from 'react-native-elements';

export default function index({ navigation }) {
  const { colors } = useTheme();
  const kyc = useSelector((state) => state.kycReducer.kyc);
  return (
    <View style={styles.BigView}>
      <View style={styles.pageHeader}>
        <Text style={[styles.HeaderText,{color:colors.text}]}> Good ? </Text>
        <Avatar  size="xlarge" source={{uri:kyc?.facePhoto?.uri}} rounded />
       </View>
      <View style={styles.pageFooter}>
        <Button
          onPress={() =>
            navigation.navigate('profilePic')
          }
        >
          Retake
        </Button>
        <Button
          onPress={() =>
            navigation.dispatch(
              CommonActions.reset({
                index: 1,
                routes: [{ name: 'passCode' }],
              })
            )
          }
        >
          Continue
        </Button>
      </View>
    </View>
  );
}
