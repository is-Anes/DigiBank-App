import { StyleSheet, Platform } from 'react-native';
export default StyleSheet.create({
  header: {
    height:'100%',
    justifyContent:'flex-end',
    alignItems:'flex-end',
    paddingTop:Platform.OS === "ios" ? 30 :0
  },
  content: {
      width:'100%',
      height:'96%',
      borderTopLeftRadius:50,
      borderTopRightRadius:50,
      padding:20
  },
  table:{
    marginTop:10,
    width:'100%',
    height:'15%',
  //  borderColor:'black',
    borderWidth:1,
    borderTopLeftRadius:20,
    borderTopRightRadius:20,
    borderBottomLeftRadius:20,
    borderBottomRightRadius:20,
    justifyContent:'flex-end'
    //backgroundColor:'red'
  },
  tableSmall:{
    marginTop:10,
    width:'100%',
    height:'60%',
  //  borderColor:'black',
    borderWidth:1,
    borderTopLeftRadius:20,
    borderTopRightRadius:20,
    borderBottomLeftRadius:20,
    borderBottomRightRadius:20
    //backgroundColor:'red'
  }
});
