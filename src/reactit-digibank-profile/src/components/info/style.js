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
    fontWeight: '600',
  },
  optionSubText: {
    fontSize: 14,
    marginLeft: 10,
    fontWeight: '400',
  },
});
