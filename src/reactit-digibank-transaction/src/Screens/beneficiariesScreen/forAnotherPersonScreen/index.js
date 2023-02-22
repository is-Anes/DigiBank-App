import React, { useRef, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Modalize } from 'react-native-modalize';
import LottieView from 'lottie-react-native';
import Container from '../../../components/container';
import Title from '../../../components/title';
import Input from '../../../components/input';
import Button from '../../../components/smallButton';
import LargeButton from '../../../components/largeButton';
import { useSelector, useDispatch } from 'react-redux';
import { setTransaction } from '../../../store/actions';
import styles from './style';
import axios from 'axios';
import Constant from "../../../utility/constant"

export default function index({ navigation, route }) {
  const { transfertProcess } = route.params;
  const dispatch = useDispatch();
  const user = useSelector((state) => state.kycReducer.user);
  const account = useSelector((state) => state.accountReducer.account);
  const transaction = useSelector(
    (state) => state.transactionReducer.transactions
  );
  const [receiverAccountNumber, setReceiverAccountNumber] = useState();
  const { colors } = useTheme();
  const modalizeRef = useRef();
  const modalizeRefError = useRef();
  const [modal, setModal] = useState(false);
  const [transactionResult, setTransactionResult] = useState([]);
  const [loading, setloading] = useState(false);
  const onOpen = () => {
    modalizeRef.current?.open();
    setModal(true);
  };
  const onOpenError = () => {
    modalizeRefError.current?.open();
    setModal(true);
  };
  const onclose = () => {
    modalizeRef.current?.close();
    setModal(false);
  };
  const oncloseError = () => {
    modalizeRefError.current?.close();
    setModal(false);
  };
  const closeBtnHandler = () => {
    onclose();
    navigation.navigate('main');
  };
  const closeBtnHandlerFailed = () => {
    oncloseError();
  };
  const buttonHandler = () => {
    setloading(true);
    axios
      .post(`${Constant.BASE_URL}${Constant.PREFIX_URL_TRANSACTION}${Constant.SAVE_TRANSACTION}`, {
        senderAccountNumber: account?.IBAN,
        receiverAccountNumber: receiverAccountNumber,
        amountSent: transfertProcess.amount,
      })
      .then((response) => {
        if (response.status === 200) {
          setloading(false);

          dispatch(
            setTransaction([
              ...transaction,
              {
                iban: account?.IBAN,
                receiverAccountNumber,
                amount: transfertProcess.amount,
              },
            ])
          );
          onOpen();
        }
      })
      .catch((e) => {
        setloading(false);
        onOpenError();
        console.warn(e);
      });
  };
  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back>For another person</Title>
        <Input>Their email address (optional)</Input>
        <Text style={[styles.subText, { color: colors.subText }]}>
          the recipient will recieve an email when the operation is over
        </Text>
        <Input>Name of the account holder</Input>
        <Input>Bank details of the befeciary</Input>
        <Input
          keyboardType="numeric"
          value={receiverAccountNumber}
          onChangeText={(value) => setReceiverAccountNumber(value)}
        >
          IBAN
        </Input>
        <View style={{ alignItems: 'center' }}>
          <Button
            onPress={() => {
              buttonHandler();
            }}
          >
            Continue
          </Button>
          {loading && <ActivityIndicator size="large" color={colors.text} />}
        </View>
        {/* SUCCESS TRANSACTION MODAL */}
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
            <View>
              <LottieView
                source={require('../../../assets/images/check.json')}
                style={styles.imgSuccess}
                autoPlay
                loop={false}
              />
              <Text style={{ color: colors.subText, alignSelf: 'center' }}>
                Transaction Completed Succefully
              </Text>
            </View>
            <LargeButton onPress={() => closeBtnHandler()}>
              Continue
            </LargeButton>
          </View>
        </Modalize>
        {/* FAILED TRANSACTION MODAL */}
        <Modalize
          ref={modalizeRefError}
          rootStyle={{ backgroundColor: '#2D56B399' }}
          adjustToContentHeight={true}
          modalStyle={[
            { backgroundColor: colors.background },
            styles.modalStyle,
          ]}
          handlePosition="inside"
        >
          <View style={styles.modalContentStyle}>
            <View>
              <LottieView
                source={require('../../../assets/images/wrong.json')}
                style={styles.img}
                autoPlay
                loop={false}
              />
              <Text style={{ color: colors.subText, alignSelf: 'center' }}>
                Transaction failed !
              </Text>
            </View>
            <LargeButton onPress={() => closeBtnHandlerFailed()}>
              Continue
            </LargeButton>
          </View>
        </Modalize>
      </Container>
    </View>
  );
}
