import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Button from '../../../component/smallButton';
import LottieView from 'lottie-react-native';
import { Modalize } from 'react-native-modalize';
import { useTheme } from '@react-navigation/native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useSelector,useDispatch } from 'react-redux';
import { KycRegisterInfos } from '../../../store/actions';

import styles from './style';

export default function index({ navigation }) {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const kyc = useSelector((state) => state.kycReducer.kyc);
  const modalizeRef = useRef(null);
  const [imageToUpload, setImageToUpload] = useState()
  const [modal, setModal] = useState(false);
  const onOpen = () => {
    modalizeRef.current?.open();
    setModal(true);
  };
  const buttonHandler=() =>{
    launchImageLibrary(
      {
        mediaType: 'photo',
        includeBase64: false,
        maxHeight: 200,
        maxWidth: 200,
      },
      (response) => {
        dispatch(KycRegisterInfos({frontID:response}))
        navigation.navigate('IdCardFrontVerification');
      },
      
    )
  }
  return (
    <View style={[styles.BigView,{backgroundColor:colors.background}]}>
      <View style={styles.pageHeader}>
        <Text style={[styles.HeaderText,{color:colors.text}]}>{kyc?.firstName} Take A picture for Your ID card </Text>
        <Text style={[styles.SecondaryText,{color:colors.subText}]}>
          only include your id card in the frame
        </Text>
        <LottieView
          source={require('../../../assets/images/frontCard.json')}
          style={styles.img}
          autoPlay
          loop={false}
        />
      </View>
      <View style={styles.pageFooter}>
        <Button onPress={() =>
        buttonHandler()
        }>
          Select
        </Button>
        <TouchableOpacity onPress={onOpen}>
          <Text style={[styles.SecondaryText,{color:colors.subText}]}>
            Check acceptable Id cards from here
          </Text>
        </TouchableOpacity>
      </View>
      <Modalize
        ref={modalizeRef}
        overlayStyle={{ backgroundColor: `${colors.primary}99` }}
        handleStyle={{ backgroundColor: colors.handleStyle }}
        adjustToContentHeight={true}
        HeaderComponent={
          <View style={styles.modalizeHeader}>
            <Text style={[styles.modalizeHeaderText,{color:colors.text}]}>Accepted ID Cards</Text>
          </View>
        }
        modalStyle={[styles.modalStyle,{backgroundColor:colors.background}]}
        handlePosition="inside"
      >
        <View style={styles.modalContentStyle}>
          <Image
            style={styles.modalImg}
            source={require('../../../assets/images/cin.png')}
          />
          <Text style={[styles.modalContentTextStyle,{color:colors.text}]}>National ID card</Text>
        </View>
      </Modalize>
    </View>
  );
}
