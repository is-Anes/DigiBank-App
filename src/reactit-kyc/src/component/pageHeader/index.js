import React from 'react';
import { View, Text } from 'react-native';
import styles from './style';

export default function index() {
  return (
    <View style={styles.container}>
      <View style={styles.headerText}>
        <Text style={styles.textStyle}> Welcome </Text>
        <Text style={styles.textStyle}> Whats's your phone number ? </Text>
      </View>
    </View>
  );
}
