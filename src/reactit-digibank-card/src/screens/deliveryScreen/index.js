import React, { useState, useRef } from 'react';
import { View, Text } from 'react-native';
import Container from '../../../components/container';
import Title from '../../../components/title';
import SmallButton from '../../../components/smallButton';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { useTheme } from '@react-navigation/native';

import styles from './style';
import { TouchableOpacity } from 'react-native';

export default function index({ navigation, route }) {
  const { colors } = useTheme();
  const [standard, setStandard] = useState(true);
  const [express, setexpress] = useState(false);
  const { orderCard } = route.params;
  return (
    <View>
      <Container>
        <Title back>Select delivery method</Title>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            setexpress(false);
            setStandard(true);
          }}
          style={[styles.option, { backgroundColor: colors.card }]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: '85%', alignItems: 'flex-start' }}>
              <Text style={[styles.text, { color: colors.text }]}>
                Standard delivery
              </Text>
              <Text style={[styles.subText, { color: colors.subText }]}>
                FREE | 10 days to deliver
              </Text>
            </View>
            <View style={{ width: '10%' }}>
              <BouncyCheckbox
                onPress={() => {
                  setexpress(false);
                  setStandard(true);
                }}
                disableBuiltInState={true}
                isChecked={standard}
                fillColor={colors.text}
                unfillColor="#FFFFFF"
                iconStyle={{ borderColor: colors.subText }}
              />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            setexpress(true);
            setStandard(false);
          }}
          style={[styles.option, { backgroundColor: colors.card }]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: '85%', alignItems: 'flex-start' }}>
              <Text style={[styles.text, { color: colors.text }]}>
                Express delivery
              </Text>
              <Text style={[styles.subText, { color: colors.subText }]}>
                10 DT | 3 days to deliver
              </Text>
            </View>
            <View style={{ width: '10%' }}>
              <BouncyCheckbox
                onPress={() => {
                  setexpress(true);
                  setStandard(false);
                }}
                disableBuiltInState={true}
                isChecked={express}
                fillColor={colors.text}
                unfillColor="#FFFFFF"
                iconStyle={{ borderColor: colors.subText }}
              />
            </View>
          </View>
        </TouchableOpacity>
        <View style={{ alignItems: 'center', marginBottom: 10 }}>
          <SmallButton
            onPress={() =>
              navigation.navigate('deliveryAddress', {
                orderCard: {
                  ...orderCard,
                  delivery: standard ? 'standard' : 'express',
                },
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
