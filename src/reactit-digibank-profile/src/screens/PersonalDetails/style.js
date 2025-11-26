import { StyleSheet,Platform } from 'react-native';
export default StyleSheet.create({
  Container: {
    flex: 1,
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
    fontWeight: 'bold',
    color: '#0634A9',
  },
  modalContentStyle: {
    paddingLeft: 20,
    paddingRight: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },
  modalContentTextStyle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0634A9',
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    
  },
  modalView: {
    width:'80%',
    height:'30%',
    margin: 20,
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  button: {
    borderRadius: 15,
    padding: 10,
    elevation: 2,
    marginLeft:20,
    marginRight:20
  },
  buttonOpen: {
    backgroundColor: "#F194FF",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
    fontWeight:'bold',
    fontSize:17
  },
  modalSubText: {
    textAlign: "center",
    fontWeight:'400',
    fontSize:17
  }
});
