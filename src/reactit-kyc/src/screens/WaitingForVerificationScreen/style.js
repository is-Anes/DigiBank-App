import { StyleSheet, Platform } from 'react-native';
export default StyleSheet.create({
  BigView: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 30 : 0,
  },
  pageHeader: {
    height: '65%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  pageFooter: {
    height: '35%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  img: {
    width: '90%',
  },
  HeaderText: {
    fontWeight: 'bold',
    fontSize: 22,
    marginTop: 50,
  },
  SecondaryText: {
    fontSize: 14,
    marginTop: 10,
  },
  SecondaryTextModal: {
    color: 'grey',
    fontSize: 18,
    marginTop: 15,
    marginBottom: 20,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  imgWait: {
    height: 290,
    width: 290,
  },
});
