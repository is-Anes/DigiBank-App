import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  option: {
    width: '90%',
    height: '70%',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    justifyContent: 'space-between',
    paddingLeft: 10,
    paddingRight: 10,
  },
  optionText: {
    fontSize: 18,
    marginLeft: 10,
    fontWeight: 'bold',
  },
  optionTextTransaction: {
    flexDirection:'row',
  },
});
