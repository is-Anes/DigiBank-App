import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  container: {
    width:'100%',
    height:'100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent:'flex-end',
  },
  singleButton: {
    width: '33.3%',
    height:'25%',
    alignItems:'center',
    justifyContent:'center'
  },
  buttonText: {
    textAlign: 'center',
    fontWeight: '300',
  },
});
