import { StyleSheet,Platform } from 'react-native';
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
    height: '35%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  img: {
    width: '90%',
  },
  HeaderText: {
    fontWeight: '500',
    fontSize: 22,
    marginTop: 50,
  },
  SecondaryText: {
    fontSize: 12,
    marginTop: 15,
    marginBottom: 20,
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
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#0634a9',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    color: '#0634A9',
    fontSize: 22,
    textAlign: 'center',
  },

  modalStyle: {
    elevation: 2,
    width:'98%',
    alignSelf:'center',
    marginBottom:Platform.OS === "ios" ? 20: "1%",
    borderBottomLeftRadius:20,
    borderBottomRightRadius:20,
    borderTopLeftRadius:20,
    borderTopRightRadius:20
  },
  modalizeHeader: {
    alignItems: 'center',
    marginTop: 20,
  },
  modalizeHeaderText: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  modalContentStyle: {
    padding: 20,
    flexDirection: 'column',
    alignItems: 'center',
  },
  modalContentTextStyle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0634A9',
  },
  modalImg: {
    resizeMode: 'contain',
    height: 220,
  },
});
