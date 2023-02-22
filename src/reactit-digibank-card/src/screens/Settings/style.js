import { StyleSheet } from 'react-native';
export default StyleSheet.create({
    text:{
        fontWeight:'500',
        fontSize:14
      },
      subText:{
          marginTop:5,
        fontSize:14,
        flex:1,
        paddingRight:10
      },
      option: {
        width: '100%',
        height: '15%',
        marginTop: 20,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        flexDirection: 'row',
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        paddingLeft: 10,
        paddingRight: 10,
      },
      ImgEmpty: {
        height: 290,
        width: 290,
      },
      bottomCardsText:{
        fontSize:20,
        marginBottom:10,
        marginTop:20
      },
      modalStyle: {
        elevation: 2,
        width:'93%',
        alignSelf:'center',
        marginBottom:20,
        borderBottomLeftRadius:20,
        borderBottomRightRadius:20,
        borderTopLeftRadius:20,
        borderTopRightRadius:20
      },
      modalContentStyle: {
        paddingLeft: 20,
        paddingRight: 20,
        paddingBottom: 30,
        alignItems: 'center',
      },
      imgSuccess:{
        width:'60%',
      },
      button:{
        width: "100%",
        height:55,
        justifyContent:'center',
        alignItems:'center',
        borderTopEndRadius:10,
        borderBottomEndRadius:10,
        borderBottomLeftRadius:10,
        borderTopLeftRadius:10,
        shadowOpacity:0.3,
        marginTop:30
    },
    buttonText:{
        color:'white',
        fontWeight:'600',
        fontSize:18
    }
});
