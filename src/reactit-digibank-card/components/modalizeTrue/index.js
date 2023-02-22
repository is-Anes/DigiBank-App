import React,{useRef} from 'react'
import { View, Text } from 'react-native'
import { Modalize } from 'react-native-modalize';
import { Portal } from 'react-native-portalize';
import LottieView from 'lottie-react-native';
import { useTheme } from "@react-navigation/native";
import styles from './style';
import PropTypes from 'prop-types';

export default function index(props) {
    const {children,modalizeRef,type,...rest}=props
    const { colors } = useTheme();
    return (
        <Portal>
        <Modalize
        ref={modalizeRef}
        {...rest}
          adjustToContentHeight={true}
          overlayStyle={{ backgroundColor: `${colors.primary}99` }}
          modalStyle={[
            { backgroundColor: colors.background },
            styles.modalStyle,
          ]}
          handlePosition="inside"
        >
          <View style={styles.modalContentStyle}>
            <LottieView
              source={type ==="success"?require('../../assets/check.json'): require('../../assets/wrong.json')}
              style={styles.imgSuccess}
              autoPlay
              loop={false}
            />
            <Text style={{ color: colors.subText, alignSelf: 'center' }}>
              {children}
            </Text>
          </View>
        </Modalize>
      </Portal>
    )
}

index.propTypes = {
  type: PropTypes.string.isRequired
};