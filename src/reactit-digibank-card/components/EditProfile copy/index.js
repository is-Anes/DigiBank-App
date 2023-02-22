import React,{useState} from 'react';
import { View, Text, TouchableOpacity, Image, TextInput } from 'react-native';
import { Avatar } from 'react-native-elements';
import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function index(props) {
  const { colors } = useTheme();
   const [isEditable, setIsEditable] = useState(false)
  const { children,label, ...rest } = props;
  return (
    <View style={[styles.option, { backgroundColor: colors.option }]}>
      <View style={{ padding: 5 }}>
        <View style={styles.label}>
          <Text style={[styles.labelText, { color: colors.text }]}>
            {label}
          </Text>
        </View>
        <TextInput
         {...rest}
          style={styles.textInput}
          placeholder={children}
          editable={isEditable}
        ></TextInput>
      </View>
      <TouchableOpacity onPress={() => { setIsEditable(true)}}>
        <Image
          style={styles.img}
          source={require('../../assets/icons/edit.png')}
        />
      </TouchableOpacity>
    </View>
  );
}
