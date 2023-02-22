import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  pageHeader: {
    height: '65%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  headerText: {
    alignItems: 'center',
  },
  textStyle: {
    color: '#0634A9',
    fontWeight: '500',
    fontSize: 22,
  },
  underlineStyleBase: {
    width: 30,
    height: 45,
    borderWidth: 0,
    borderBottomWidth: 1,
  },
  underlineStyleHighLighted: {
    borderColor: '#03DAC6',
  },
  a: {
    color: '#0634A9',
  },
  subText: {
    fontSize: 12,
    marginTop: 5,
  },
  bigView:{
    flex:1,
  },
  img:{
zIndex:1,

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
  ImgEmpty: {
    height: 290,
    width: 290,
  }
});
