import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  Container: {
    flex: 1,
  },
  subText: {
    fontSize: 11,
    marginTop: 10,
  },

  modalizeHeader: {
   // marginTop: 20,
    padding:10,
   // width:'100%',
   // justifyContent:'center',
   // alignItems:'center'

  },
  modalStyle: {
    flex:1,
    padding:5,
    zIndex:1
    
  },
  modalContentStyle: {
    padding: 10,
    flexDirection: 'column',
    //backgroundColor:'blue',
  },
  modalContentTextStyle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0634A9',
  },
  img: {
    position: 'absolute',
    width:90,
    height:90,
    alignSelf:'center',
    marginTop:50
  },
  Text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  TextBig: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  table: {
    marginTop: 10,
    width: '100%',
    height: 90,
    borderWidth: 0.5,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    justifyContent: 'flex-end',
  },
  tableContent: {
    flexDirection: 'row',
    height:20,

  },
  firstTitle: {
    width: '50%',
  },
  secondTitle: {
    width: '50%',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  firstTitleAlign: {
    alignSelf: 'center',
    fontWeight: 'bold',
  },
  SecondTitleAlign: {
    fontWeight: 'bold',
  },

});
