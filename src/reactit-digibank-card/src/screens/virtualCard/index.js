import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
  Modal,
  ActivityIndicator
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import { Modalize } from 'react-native-modalize';
import Card from '../../../components/card';
import Container from '../../../components/container';
import Title from '../../../components/title';
import LottieView from 'lottie-react-native';
import EditProfile from '../../../components/EditProfile';
import SmallButton from '../../../components/smallButton';
import { useTheme } from '@react-navigation/native';
import styles from './style';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { setCard } from '../../store/actions';
import { Portal } from 'react-native-portalize';
import constant from '../../utility/constant'

data = [
  {
    type: 'standard',
  },
  {
    type: 'gold',
  },
];

export default function index({ navigation }) {
  const user = useSelector((state) => state.kycReducer.user);
  const account = useSelector((state) => state.accountReducer.account);
  const [cardName, setcardName] = useState('');
  const [amount, setamount] = useState(0);
  const { colors } = useTheme();
  const [date, setDate] = useState(new Date());
  const [accountID, setaccountID] = useState();
  const [modal, setModal] = useState(false);
  const dispatch = useDispatch();

  const onOpen = () => {
    modalizeRef.current?.open();
    setModal(true);
  };
  const onClose = () => {
    modalizeRef.current?.close();
    setModal(false);
  };

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const modalizeRef = useRef(null);
  const [accountNumber, setaccountNumber] = useState();
  const [balance, setBalance] = useState();
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setloading] = useState(false)
  const d = new Date();
  const y = d.getFullYear();

  const buttonHandler = () => {
    if (amount <= balance) {
      setloading(true);
      axios
        .post(
          `${constant.BASE_URL}${constant.PREFIX_URL_ACCOUNT}${constant.ADD_VIRTUAL_CARD}${accountID}`,
          {
            balance: amount,
            cardName: cardName,
            dateExp: date,
            onlinePayment: true,
            status: true,
          }
        )
        .then((response) => {
          if(response.status === 200){
            dispatch(setCard([...response.data.card,{}]))
          setloading(false);
          navigation.navigate('cardHome');
          }
        
        })
        .catch((e) => console.warn(e));
    } else {
      setModalVisible(true);
    }
  };
  const getAccountByUser = async () => {
    await axios
      .get(`http://146.59.146.225:8080/api/account/getAccountByUser/${user?.id}`)
      .then(async (AccountResponse) => {
        await await setaccountNumber(AccountResponse.data.IBAN);
        await setBalance(AccountResponse.data.Balance);
        await setaccountID(AccountResponse.data.ID);
      });
  };
  useEffect(() => {
    getAccountByUser();
  }, []);
  return (
    <View>
      <Container>
        <Title back>Virtual card</Title>
        <View style={{ marginTop: 20, height: '82%' }}>
          <Card
            type="virtual"
            owner={user?.firstName+' '+user?.lastName}
            cardName={cardName}
            cvv='***'
            Number={account?.accountNumber}
            expDate={
              (date.getMonth() + 1).toString() + ' / ' + date.getFullYear().toString().substring(2,4)
            }
          />
          <View
            style={{
              alignItems: 'center',
              marginTop: 20,
              height: '100%',
              width: '100%',
            }}
          >
            {
              loading &&(
                <ActivityIndicator size="large" color={colors.text} />
              )
            }
            <Text style={[styles.text, { color: colors.text }]}>
              Card Settings
            </Text>
            <Modal
              animationType="slide"
              transparent={true}
              visible={modalVisible}
              presentationStyle="overFullScreen"
              onRequestClose={() => {
                setModalVisible(!modalVisible);
              }}
            >
              <View style={styles.centeredView}>
                <View
                  style={[styles.modalView, { backgroundColor: colors.card }]}
                >
                  <Text style={[styles.modalText, { color: colors.text }]}>
                    Fill in required infos !
                  </Text>
                  <Text
                    style={[styles.modalSubText, { color: colors.subText }]}
                  >
                    All of the below infos are required, take a good attention
                    when filling them out !
                  </Text>
                  <View style={{ flexDirection: 'row', marginTop: 50 }}>
                    <TouchableOpacity
                      style={[
                        styles.button,
                        { backgroundColor: colors.primary },
                      ]}
                      onPress={() => setModalVisible(!modalVisible)}
                    >
                      <Text style={styles.textStyle}>Confirm</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
            <TouchableOpacity
              activeOpacity={0.7}
              style={[styles.monthSelect, { backgroundColor: colors.card }]}
              onPress={onOpen}
            >
              <Text style={[styles.smallText, { color: colors.text }]}>
                when this card should expire ?
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  marginTop: 10,
                }}
              >
                <Text style={[styles.monthText, { color: colors.text }]}>
                  {date.toDateString()}
                </Text>
                <View>
                  <View>
                    <Image
                      style={styles.img}
                      source={require('../../../assets/icons/arrowDown.png')}
                    />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
            <EditProfile
              label="Total amount"
              value={amount}
              onChangeText={(value) => setamount(value)}
              keyboardType={Platform.OS == 'android' ? 'numeric' : 'number-pad'}
            >
              Set an amount that is less than your balance
            </EditProfile>
            <EditProfile
              label="Give your card a name"
              value={cardName}
              onChangeText={(value) => setcardName(value)}
            >
              exp : Online purchases card
            </EditProfile>
          </View>
        </View>

        <View style={{ alignItems: 'center', height: '18%' }}>
          <SmallButton onPress={() => buttonHandler()}>continue</SmallButton>
        </View>
        <Portal>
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
              <Text style={{ color: colors.subText }}>
                Select expiration date
              </Text>
            </View>
            <DatePicker
              mode="date"
              date={date}
              maximumDate={new Date( new Date().getFullYear() + 4, new Date().getMonth(), new Date().getDate())}
              onDateChange={setDate}
              androidVariant="iosClone"
              textColor={colors.text}
              minimumDate={d}
            />
            <SmallButton onPress={() => onClose()}>Continue</SmallButton>
          </View>
        </Modalize>
        </Portal>
      </Container>
    </View>
  );
}
