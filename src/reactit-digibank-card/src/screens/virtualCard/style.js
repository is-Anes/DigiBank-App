import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  cardSettingsLabel: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  smallText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  monthText: {
    fontWeight: 'bold',
  },
  img: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
    marginLeft: 5,
  },
  lottie: {
    width: '90%',
    height: '90%',
    position: 'absolute',
    zIndex: 1,
    marginLeft: 10,
  },
  modalStyle: {
    elevation: 2,
  },
  modalizeHeader: {
    alignItems: 'center',
    marginTop: 20,
  },
  modalizeHeaderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0634A9',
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
  monthSelect: {
    marginTop: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    width: '100%',
    height: '10%',
    alignSelf: 'center',
    shadowColor: '#0634A9',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    justifyContent: 'center',
  },

  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    width: '80%',
    height: '30%',
    margin: 20,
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
    borderRadius: 15,
    padding: 10,
    elevation: 2,
    marginLeft: 20,
    marginRight: 20,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 17,
  },
  modalSubText: {
    textAlign: 'center',
    fontWeight: '400',
    fontSize: 17,
  },
});
