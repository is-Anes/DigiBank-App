import { StyleSheet } from 'react-native';
export default StyleSheet.create({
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
    height:50,
    borderWidth:.5,
    borderTopLeftRadius:20,
    borderTopRightRadius:20,
    borderBottomLeftRadius:20,
    borderBottomRightRadius:20,
    //justifyContent:'flex-start',
    alignItems:'center',
    padding:10,
    flexDirection:'row',
    zIndex:2
    //backgroundColor:'red'
  },
  SecondTitleAlign:{
    marginLeft:10
  },
  SecondTitleAlign2:{
    width:'25%',
    textAlign:'center',
    zIndex:30
  }
 
 
});
