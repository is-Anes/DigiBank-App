import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  BigView: {
    flex: 1,
  },
  pageHeader: {
    height: '65%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  pageFooter: {
    height: '50%',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    flexDirection: 'row',
  },
  img: {
    height: '70%',
    width: '99%',
    alignItems: 'center',
    overflow:"hidden",
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderTopLeftRadius:20,
    borderTopRightRadius:20,
    borderBottomLeftRadius:20,
    borderBottomRightRadius:20
  },
  HeaderText: {
    color: '#0634A9',
    fontWeight: '500',
    fontSize: 22,
    marginTop:15
  },
});
