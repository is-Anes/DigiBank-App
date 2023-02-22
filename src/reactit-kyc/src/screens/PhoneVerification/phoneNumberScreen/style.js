import { StyleSheet } from 'react-native';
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
  pageFooter: {
    height: '35%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  devider: {
    height: '80%',
    marginTop: 5,
    width: 1,
    backgroundColor: '#0634A9',
    marginLeft: 10,
  },
  input: {
    borderBottomWidth: 1,
    width: '60%',
    height: 55,
    marginLeft: 10,
    borderWidth: 0,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderTopRightRadius: 10,
    paddingLeft: 5
  },
  headerText: {
    alignItems: 'center',
  },
  textStyle: {
    color: '#0634A9',
    fontWeight: '500',
    fontSize: 22,
    //   fontFamily:'CenturyGothic-Bold'
  },
});
