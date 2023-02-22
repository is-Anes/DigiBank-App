import { StyleSheet,Platform } from 'react-native';
export default StyleSheet.create({
  pageHeader: {
    height: '65%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  bigView:{
    flex:1
  },
  pageFooter:{
    height:'30%',
    alignItems:'center',
    justifyContent:'flex-end'
  },
  headerText: {
    fontWeight: '500',
    fontSize: 22,
    marginBottom: 50,
  },
  input: {
    paddingTop: 20,
  },
  line: {
    height: 8,
    width: '100%',
    
    borderBottomEndRadius: 10,
    borderBottomLeftRadius: 10,
    borderTopEndRadius: 10,
    borderTopLeftRadius: 10,
  },
  circleBlue: {
    width: 22,
    height: 22,
    borderRadius: 22 / 2,
    borderWidth: 1,
    borderColor: 'white',
  },
  circleWhite: {
    width: 22,
    height: 22,
    borderRadius: 22 / 2,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#0D315F'
  },
  Circles: {
    flexDirection: 'row',
    width:'100%',
    height:25,
    position:'absolute',
    justifyContent: 'space-around',

  },
  img:{
      width:15,
      height:15,
      marginTop:3,
      marginLeft:3
  },
  CircleText:{
    textAlign:'center',
    marginTop: 5,
    width: 80,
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
});
