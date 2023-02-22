import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  pageHeader: {
    height: '65%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  pageFooter:{
    height:'30%',
    alignItems:'center',
    justifyContent:'flex-end'
  },
  buttonPosition:{

  },
  headerText: {
    color: '#0634A9',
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
    backgroundColor: '#0634A9',
    borderBottomEndRadius: 10,
    borderBottomLeftRadius: 10,
    borderTopEndRadius: 10,
    borderTopLeftRadius: 10,
  },
  circleBlue: {
    width: 22,
    height: 22,
    borderRadius: 22 / 2,
    backgroundColor: '#0634A9',
    borderWidth: 1,
    borderColor: 'white',
  },
  circleWhite: {
    width: 22,
    height: 22,
    borderRadius: 22 / 2,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#0634A9'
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
    color:'#0634A9',
    fontSize:12
  }
});
