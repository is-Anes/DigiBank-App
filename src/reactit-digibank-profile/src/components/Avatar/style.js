import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  option: {
    marginTop: 20,
    alignItems:'center',
    shadowColor: '#000',
    borderBottomLeftRadius:20,
    borderBottomRightRadius:20,
    borderTopLeftRadius:20,
    borderTopRightRadius:20,
    height:'20%',
    width:'100%',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    justifyContent:'space-around',
    alignSelf:'center',
    paddingLeft:10,
    paddingRight:10,
  },
  profileName:{
    fontSize:16,
    flex:1,
    textAlign:"center"
  },
  img: {
    width: 15,
    height: 15,
  },
});
