import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Dimensions,
  FlatList,
  TouchableOpacity,
  Image,
  Animated,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
const { width, height } = Dimensions.get('screen');
import Container from '../../../components/container';
import Option from '../../../components/option';
import Title from '../../../components/title';
import SmallInput from '../../../components/inputSmall';
import ButtonLarge from '../../../components/largeButton';
import ButtonLargeSecondary from '../../../components/largButtonSecondary';
import { Modalize } from 'react-native-modalize';
import { Avatar } from 'react-native-elements';
import faker from 'faker';
faker.seed(10);
import styles from './style';

export default function index({ navigation, route }) {
  const { transfertProcess } = route.params;
  const onOpen = () => {
    modalizeRef.current?.open();
    setModal(true);
  };
  const [modal, setModal] = useState(false);
  const { colors } = useTheme();
  const modalizeRef = useRef(null);
  const DATA = [...Array(30).keys()].map((_, i) => {
    return {
      key: faker.random.uuid(),
      image: `https://randomuser.me/api/portraits/${faker.helpers.randomize([
        'women',
        'men',
      ])}/${faker.random.number(60)}.jpg`,
      name: faker.name.findName(),
      accountNumber: 'ends with 225',
      bank: 'DIGIBANK',
    };
  });
  const SPACING = 20;
  const AVATAR_SIZE = 70;
  const ITEM_SIZE = AVATAR_SIZE + SPACING * 3;

  const scrollY = React.useRef(new Animated.Value(0)).current;
  return (
    <View style={[styles.Container, { backgroundColor: colors.background }]}>
      <Container>
        <Title back>Who to send to ?</Title>
        <Option
          beneficiaries
          arrow
          onPress={() =>
            navigation.navigate('forMe', {
              transfertProcess: {
                ...transfertProcess,
                to: 'forMe',
              },
            })
          }
        >
          For me
        </Option>
        <Option
          anotherPerson
          arrow
          onPress={() =>
            navigation.navigate('forAnotherPerson', {
              transfertProcess: {
                ...transfertProcess,
                to: 'anotherPerson',
              },
            })
          }
        >
          For another person
        </Option>
        <Option company arrow onPress={() => navigation.navigate('forCompany')}>
          For a company
        </Option>

        <View style={styles.titlePosition}>
          <Text style={[{ color: colors.text }, styles.title]}>
            Select beneficiaries
          </Text>
        </View>

        {true ? (
          <View
            style={{
              flex: 1,
              marginTop: 5,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Image
              source={require('../../../assets/images/emptyBenef.png')}
              style={styles.ImgEmpty}
            />
            <Text style={[styles.bottomCardsText, { color: colors.text }]}>
              You have no beneficiaries for now !
            </Text>
            <Text style={{ color: colors.subText }}>
              Transfert money so they can be added automatically
            </Text>
          </View>
        ) : (
          <Animated.FlatList
            data={DATA}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { y: scrollY } } }],
              { useNativeDriver: true }
            )}
            keyExtractor={(item) => item.key}
            renderItem={({ item, index }) => {
              const inputRange = [
                -1,
                0,
                ITEM_SIZE * index,
                ITEM_SIZE * (index + 2),
              ];
              const opacityInputRange = [
                -1,
                0,
                ITEM_SIZE * index,
                ITEM_SIZE * (index + 1),
              ];
              const scale = scrollY.interpolate({
                inputRange,
                outputRange: [1, 1, 1, 0],
              });
              const opacity = scrollY.interpolate({
                inputRange: opacityInputRange,
                outputRange: [1, 1, 1, 0],
              });
              return (
                <Animated.View
                  style={{ paddingLeft: 5, paddingRight: 5, width: '100%' }}
                >
                  <TouchableOpacity
                    style={[
                      styles.card,
                      {
                        padding: SPACING,
                        marginBottom: SPACING,
                        opacity,
                        transform: [{ scale }],
                        backgroundColor: colors.card,
                      },
                    ]}
                    activeOpacity={0.7}
                    onPress={onOpen}
                  >
                    <Image
                      source={{ uri: item.image }}
                      style={{
                        width: AVATAR_SIZE,
                        height: AVATAR_SIZE,
                        borderRadius: AVATAR_SIZE,
                        marginRight: SPACING / 2,
                      }}
                    />
                    <Animated.View>
                      <Text style={[styles.cardTitle, { color: colors.text }]}>
                        {item.name}
                      </Text>
                      <Text
                        style={[
                          styles.cardAccountNumber,
                          { color: colors.subText },
                        ]}
                      >
                        {item.accountNumber}
                      </Text>
                      <Text
                        style={[
                          styles.cardAccountNumber,
                          { color: colors.text },
                        ]}
                      >
                        {item.bank}
                      </Text>
                    </Animated.View>
                  </TouchableOpacity>
                </Animated.View>
              );
            }}
          />
        )}

        <Modalize
          ref={modalizeRef}
          rootStyle={{ backgroundColor: '#2D56B399' }}
          adjustToContentHeight={true}
          modalStyle={[
            { backgroundColor: colors.background }
          ]}
          handlePosition="inside"
        >
          <View style={styles.modalContentStyle}>
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <View style={{ width: '20%', paddingLeft: 20, marginTop: 20 }}>
                  <Avatar
                    rounded
                    source={require('../../../assets/icons/male.png')}
                  />
                </View>
                <View style={{ width: '80%' }}>
                  <SmallInput>beneficiarie's Name</SmallInput>
                </View>
              </View>
              <SmallInput>IBAN</SmallInput>
              <SmallInput>SWIFT bank code</SmallInput>
              <SmallInput>Account type</SmallInput>
            </View>
            <View>
              <ButtonLarge>Send</ButtonLarge>
              <ButtonLargeSecondary>Delete account</ButtonLargeSecondary>
            </View>
          </View>
        </Modalize>
      </Container>
    </View>
  );
}
