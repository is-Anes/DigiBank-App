import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  Container: {
    flex: 1,
  },
  subTitle: {
    alignSelf: 'center',
    marginTop: 10,
  },
  date: {
    marginTop: 10,
    fontWeight: 'bold',
    width: '100%',
    backgroundColor: 'black',
  },
  card: {
    paddingRight: 5,
    width: '100%',
    alignItems: 'flex-end',
    backgroundColor: 'red',
  },
  cardPosition: {
    flexDirection: 'row',
    width: '90%',
    height: 84,
    justifyContent: 'space-around',
    backgroundColor: 'green',
  },
  ImgEmpty: {
    height: 290,
    width: 290,
  },
});
