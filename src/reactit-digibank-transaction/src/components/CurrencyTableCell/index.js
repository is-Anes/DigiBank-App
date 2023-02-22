import React from 'react';
import { View, Text, Image,TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function index(props) {
  const { colors } = useTheme();
  const { item, ...rest} = props;
  return (
    <TouchableOpacity {...rest} style={[styles.tableSmall, { borderColor: colors.subText }]} activeOpacity={.7}>
      <View style={{ width: '50%', flexDirection: 'row', marginLeft:1 }}>
        <Image
          source={item?.flag}
          style={{ width: 20, height: 20 }}
        />
        <Text style={[styles.SecondTitleAlign, { color: colors.BlackText }]}>{item?.Currency}</Text>
      </View>
      <View style={{justifyContent:'space-between',flexDirection: 'row',width:'50%',zIndex:20 }}>
      <Text style={[styles.SecondTitleAlign2, { color: colors.BlackText }]}>{item?.Unit}</Text>
      <Text style={[styles.SecondTitleAlign2, { color: colors.BlackText }]}>{item?.Purchase}</Text>
      <Text style={[styles.SecondTitleAlign2, { color: colors.BlackText }]}>{item?.Sale}</Text>
      </View>
    </TouchableOpacity>
  );
}
