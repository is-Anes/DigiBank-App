import React,{Children, useState} from 'react'
import { View, TextInput } from 'react-native'
import { useTheme } from "@react-navigation/native";
import styles from './style'

export default function index(props) {
    const { colors } = useTheme();
    const [isHighlighted, setIsHighlighted] = useState(false)
    const {children,...rest}=props
    return (
        <TextInput
        { ...rest}
            style={[styles.input,{color:colors.text}, isHighlighted ? {borderColor:colors.primary} :styles.isNotHighlighted]}
           clearButtonMode={true}
            onFocus={() => { setIsHighlighted(true)}}
            onBlur={() => {setIsHighlighted(false)}}
             
          />
    )
}
