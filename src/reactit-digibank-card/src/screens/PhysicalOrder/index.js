import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Card from '../../../components/card';
import Container from '../../../components/container';
import Title from '../../../components/title';
import SmallButton from '../../../components/smallButton';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import Swiper from 'react-native-swiper';
import { useTheme } from '@react-navigation/native';
import styles from './style';
import { useSelector, useDispatch } from 'react-redux';

data = [
  {
    type: 'standard',
  },
  {
    type: 'Premium',
  },
];

export default function index({ navigation }) {
  const { colors } = useTheme();
  const user = useSelector((state) => state.kycReducer.user);
  const [selected, setSelected] = useState('gold');
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <View>
      <Container>
        <Title back>Physical card</Title>
        <View style={{ marginTop: 20 }} />
        <Swiper
          showsButtons={false}
          loop={false}
          onIndexChanged={(index) => setSelectedIndex(index)}
          dot={
            <View
              style={{
                backgroundColor: 'rgba(0,0,0,.2)',
                width: 8,
                height: 8,
                borderRadius: 4,
                marginBottom: 200,
                marginLeft: 3,
                marginRight: 3,
              }}
            />
          }
          activeDot={
            <View
              style={{
                backgroundColor: '#007aff',
                width: 8,
                height: 8,
                borderRadius: 4,
                marginBottom: 200,
                marginLeft: 3,
                marginRight: 3,
              }}
            />
          }
        >
          {data.map((item, index) => (
            <View style={{ flex: 1 }}>
              <Card
                vertical
                type={index === 0 ? 'standard' : selected}
                cardName={`${user?.firstName} ${user?.lastName}`}
                Number="**** **** **** 1234"
              />
              {index === 1 && (
                <View
                  style={{
                    alignItems: 'center',
                    marginBottom: 20,
                    marginTop: 80,
                  }}
                >
                  <Text style={[styles.BottomHalfText, { color: colors.text }]}>
                    order the card
                  </Text>
                  <Text
                    style={[
                      styles.BottomHalfSubText,
                      { color: colors.subText },
                    ]}
                  >
                    Premium card
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                      width: '60%',
                      marginTop: 15,
                    }}
                  >
                    <TouchableOpacity onPress={() => setSelected('gold')}>
                      <Image
                        style={styles.smallCircle}
                        source={require('../../../assets/cardBackground/goldCircle.png')}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setSelected('black')}>
                      <Image
                        style={styles.smallCircle}
                        source={require('../../../assets/cardBackground/blackCircle.png')}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setSelected('pink')}>
                      <Image
                        style={styles.smallCircle}
                        source={require('../../../assets/cardBackground/pinkCircle.png')}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          ))}
        </Swiper>
        <View style={{ alignItems: 'center', marginBottom: 10 }}>
          <SmallButton
            onPress={() =>
              navigation.navigate('delivery', {
                orderCard:
                  selectedIndex === 0
                    ? { type: 'standard' }
                    : { type: 'premium', color: selected },
              })
            }
          >
            continue
          </SmallButton>
        </View>
      </Container>
    </View>
  );
}
