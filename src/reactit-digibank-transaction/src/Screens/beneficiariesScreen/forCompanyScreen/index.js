import React, { useRef, useState } from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Modalize } from 'react-native-modalize';
import LottieView from 'lottie-react-native';
import Container from '../../../components/container';
import Title from '../../../components/title';
import Input from '../../../components/input';
import Button from '../../../components/smallButton';
import LargeButton from '../../../components/largeButton';
import styles from './style';

export default function index() {
  const { colors } = useTheme();
  const modalizeRef = useRef(null);
  const [modal, setModal] = useState(false);
  const [IBAN, setIBAN] = useState('');
  const onOpen = () => {
    modalizeRef.current?.open();
    setModal(true);
  };
  const onclose = () => {
    modalizeRef.current?.close();
    setModal(false);
  };
  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back>For a company</Title>
        <Input>Their email address (optional)</Input>
        <Text style={[styles.subText, { color: colors.subText }]}>
          the recipient will recieve an email when the operation is over
        </Text>
        <Input>Name of the company</Input>
        <Input>Bank details of the befeciary</Input>
        <Input keyboardType = 'numeric' value={IBAN} onChangeText={(value) => setIBAN(value)}>
          IBAN
        </Input>
        <View style={{ alignItems: 'center' }}>
          <Button onPress={onOpen}>Continue</Button>
        </View>
        <Modalize
          ref={modalizeRef}
          rootStyle={{ backgroundColor: '#2D56B399' }}
          adjustToContentHeight={true}
          modalStyle={[
            { backgroundColor: colors.background },
            styles.modalStyle,
          ]}
          handlePosition="inside"
        >
          <View style={styles.modalContentStyle}>
            {IBAN.length != 8 ? (
              <View>
                  <LottieView
                    source={require('../../../assets/images/wrong.json')}
                    style={styles.img}
                    autoPlay
                    loop={true}
                  />
                    <Text style={{color:colors.subText}}>Please enter a valid IBAN</Text>
              </View>
            ) : (
                <View style={{alignItems:'center'}}>
                <LottieView
                  source={require('../../../assets/images/check.json')}
                  style={styles.imgSuccess}
                  autoPlay
                  loop={true}
                />
                  <Text style={{color:colors.subText}}>Your money has been transfered successfuly</Text>
            </View>
            )}
            <LargeButton onPress={onclose}>Continue</LargeButton>
          </View>
        </Modalize>
      </Container>
    </View>
  );
}
