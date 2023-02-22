import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  pageHeader: {
    height: '65%',
    width:'100%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  pageFooter: {
    height: '35%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  img: {
    width: "90%",
    height: "90%",
    position: 'absolute',
    marginTop:"50%",
    marginLeft:"2%"

  },
  circleBlue: {
    width: 22,
    height: 22,
    borderRadius: 22 / 2,
    borderWidth: 1,
    borderColor: 'white',
    marginRight:10
  },
  circleWhite: {
    width: 22,
    height: 22,
    borderRadius: 22 / 2,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#0634A9',
    marginRight:10
  },
  headerText:{
    alignItems:'center',
},
textStyle:{
    color:'#0634A9',
    fontWeight:'500',
    fontSize:22,
    marginTop:5
    //fontFamily:''
},
subtextStyle:{
    fontSize:12,
    marginTop:15,
    marginBottom:20
}

  
});
