import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  option: {
    width: '100%',
    height: '9%',
    marginTop: 20,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    paddingLeft: 10,
    paddingRight: 10,
  },
  text:{
    fontWeight:'500',
    fontSize:14
  },
  subText:{
    fontSize:14
  }
});
