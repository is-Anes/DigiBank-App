import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  input: {
    width: '80%',
    height: 55,
    marginLeft: 10,
    borderWidth: 1,
    borderColor: '#eaeaea',
    borderTopLeftRadius: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    borderTopRightRadius: 30,
    paddingLeft: 20,
    shadowOpacity: 0.3,
    marginTop:10,

  },
  textInput: {
    borderColor: 'grey',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 8,
    height: 43,
  },

  isNotHighlighted: {
    borderColor: 'grey',
  },
});
