import React, { useState, useRef } from 'react';
import { View, Text, ActivityIndicator, Modal, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Container from '../../components/container';
import EditProfile from '../../components/EditProfile';
import Title from '../../components/title';
import Avatar from '../../components/Avatar';
import LargeButton from '../../components/largeButton';
import LargeButtonModulize from '../../components/LargeButtonModulize';
import { Modalize } from 'react-native-modalize';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useSelector, useDispatch } from 'react-redux';
import { LoggedUsedInfo } from '../../../../reactit-kyc/src/store/actions';
import axios from 'axios';
import styles from './style';
import { Portal } from 'react-native-portalize';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constant from "../../utility/constant"

export default function index({ navigation }) {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.kycReducer.user);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setloading] = useState(false)
  const [address, setAddress] = useState(user?.address);
  const [email, setEmail] = useState(user?.email);
  const [avatar, setAvatar] = useState(user?.avatar ? {uri:`${Constant.BASE_URL_PHOTO}${user?.avatar}`} : require('../../assets/icons/male.png'));
  const [imageToUpload, setImageToUpload] = useState()
  const onOpen = () => {
    modalizeRef.current?.open();
  };
  updateImage = () =>{
    axios.post (`${Constant.BASE_URL}${Constant.PREFIX_URL}${Constant.UPDATE_PROFIL}${user?.id}`, {
      files: { avatar },
      'content-type': 'multipart/form-data'
      })
      .then((r) => console.warn("update succefully",r.status))
      .catch((e) => console.warn(e),
      );
  }
  const galleryUpload = async () => {
    modalizeRef.current?.close();
    
    launchImageLibrary(
      {
        mediaType: 'photo',
        includeBase64: true,
        maxHeight: 200,
        maxWidth: 200,
      },
      (response) => {
        setAvatar({uri:response.uri})
        setImageToUpload(response)
       // updateImage()
      }
    );
  };
  const modalizeRef = useRef(null);
  const updateHandler =  () => {
    setloading(true)
    let formData = new FormData();

     formData.append('address', address);   
     formData.append('email', email);  
     imageToUpload &&  formData.append('files', {
      uri: imageToUpload?.uri,
      name: imageToUpload?.fileName,
      type: imageToUpload?.type,
    });  
     axios.post
    (`${Constant.BASE_URL}${Constant.PREFIX_URL}${Constant.UPDATE_PROFIL}${user?.id}`,formData,{     
      headers: { 'content-type': 'multipart/form-data' }
  })
    .then(async (response) => {
      if(response.status === 200) {
   await  dispatch(LoggedUsedInfo({...user,avatar:""}))
    await  dispatch(LoggedUsedInfo({...user,...response.data}))
      await AsyncStorage.setItem('@stored_User', JSON.stringify({...user,...response.data}));
      setloading(false)
      }
      
    })
    .catch((error) => {
      setloading(false)
      setModalVisible(true)
    });
  };

  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back>Personal Details</Title>
          <Avatar avatar={avatar} edit onPress={() => onOpen()}>
            (+216) {user?.phoneNumber} | {user?.firstName} {user?.lastName}
          </Avatar>
        {
          loading && (
            <ActivityIndicator size="large" color={colors.text} />
          )
        }
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          presentationStyle="overFullScreen"
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}
        >
            <View style={styles.centeredView}>
            <View style={[styles.modalView, { backgroundColor: colors.card }]}>
              <Text style={[styles.modalText, { color: colors.text }]}>
                Update failed
              </Text>
              <Text style={[styles.modalSubText, { color: colors.subText }]}>
                Can't be updated, try again later !
              </Text>
              <View style={{ flexDirection: 'row', marginTop: 50 }}>
                <TouchableOpacity
                  style={[styles.button, { backgroundColor: colors.primary }]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.textStyle}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
        
 
        <EditProfile
          label="Address"
          value={address}
          onChangeText={(value) => setAddress(value)}
          />
        <EditProfile
          label="Email"
          value={email}
          onChangeText={(value) => setEmail(value)}
          />
          <View style={{flex:1,justifyContent:'flex-end',paddingBottom:20}}>
              <LargeButton
          onPress={() => {
            updateHandler();
          }}
        >
          Update
        </LargeButton>
          </View>
      
        <Portal>
        <Modalize
          ref={modalizeRef}
          adjustToContentHeight={true}
          overlayStyle={{ backgroundColor: `${colors.primary}99` }}
          modalStyle={[
            { backgroundColor: colors.background },
            styles.modalStyle,
          ]}
          handleStyle={{ backgroundColor: colors.handleStyle }}
          handlePosition="inside"
        >
          <View style={styles.modalContentStyle}>
            <LargeButtonModulize onPress={() => galleryUpload()}>
              From gellery
            </LargeButtonModulize>
            <LargeButtonModulize
              onPress={() =>
                launchCamera(
                  {
                    mediaType: 'photo',
                    includeBase64: false,
                    maxHeight: 200,
                    maxWidth: 200,
                  },
                  (response) => {
                    setResponse(response);
                  }
                )
              }
            >
              From Camera
            </LargeButtonModulize>
            <LargeButton onPress={() => modalizeRef.current?.close()}>Cancel</LargeButton>
          </View>
        </Modalize>
        </Portal>
      </Container>
    </View>
  );
}
