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
    alignItems: 'center',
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
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    height: '40%',
    width: '100%',
    justifyContent: 'center',
  },
  labelText: {
    fontWeight: 'bold',
  },
  img: {
    width: 20,
    height: 20,
  },
  textInput: {
    height: '60%',
    width: '100%',
  },
});
