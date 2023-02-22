import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  pageHeader: {
    height: '65%',
    alignItems: 'center',
    flexDirection: 'column',
  },
  pageFooter: {
    height: '32%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom:20
  },
  input: {
    width: '90%',
    height: 55,
    marginLeft: 10,
    borderWidth: 1,
    borderColor: '#B7C1D9',
    borderTopLeftRadius: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    borderTopRightRadius: 30,
    paddingLeft: 20,
    shadowOpacity: 0.3,
    marginTop:10
  },
  HeaderText: {
    color: '#0634A9',
    fontWeight: '500',
    fontSize: 22,
    marginTop: 50,
  },
  SecondaryText:{
    color:'grey',
    fontSize:12,
    marginTop:5,
    marginBottom:20
  }
});