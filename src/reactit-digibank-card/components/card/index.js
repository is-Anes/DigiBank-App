import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  ImageBackground,
  Image
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import styles from './style';

export default function index(props) {
  const { colors } = useTheme();
  const { owner, Number, type, vertical, expDate, cvv, cardName,freezed, ...rest } = props;
  const [image, setImage] = useState(require('../../assets/cardBackground/standard.png'));

  useEffect(() => {
    background();
  }, [type]);
  
  const background = () => {
    switch (type) {
      case 'standard':
        setImage(require('../../assets/cardBackground/standard.png'));
       
        break;
      case 'black':
        setImage(require('../../assets/cardBackground/black.png'));
    
        break;
      case 'gold':
        setImage(require('../../assets/cardBackground/gold.png'));
     
        break;
      case 'pink':
        setImage(require('../../assets/cardBackground/pink.png'));
     
        break;
      default:
        return null;
    }
  };

  return (
    <View>
      <ImageBackground
        style={
          props.vertical
            ? [styles.VerticalbackgroundCard]
            : [styles.backgroundCard]
        }
        imageStyle={
          props.vertical ? { resizeMode: 'contain' } : { resizeMode: 'stretch' }
        }
        source={image}
      >
        {
          props.freezed && (
            <Image source={require('../../assets/freezed.png')} style={{zindex:-1,height:40,width:40}} />
          )
        }
         
        <Text style={[styles.cardNameAbove, { color: colors.cardText,marginTop: props.vertical ? 130 : 0}]}>{props.cardName}</Text>
        <View>
          <View>
            <Text style={[styles.cardName, { color: colors.cardText }]}>
              {owner}
            </Text>
            <Text style={[styles.cardName, { color: colors.cardText }]}>
              {Number}
            </Text>
          </View>
          <View style={[styles.bottomCard]}>
            <View>
              <Text
                style={[
                  styles.bottomCardTextSecondary,
                  { color: colors.cardText },
                ]}
              >
                Valid Thru
              </Text>
              <Text
                style={[
                  styles.bottomCardTextPrimary,
                  { color: colors.cardText },
                ]}
              >
                {expDate}
              </Text>
            </View>
            <View>
              <Text
                style={[
                  styles.bottomCardTextSecondary,
                  { color: colors.cardText },
                ]}
              >
                CVV
              </Text>
              <Text
                style={[
                  styles.bottomCardTextPrimary,
                  { color: colors.cardText },
                ]}
              >
                {cvv}
              </Text>
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}
