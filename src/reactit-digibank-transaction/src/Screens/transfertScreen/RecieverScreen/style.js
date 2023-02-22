import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  Container: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  titlePosition: {
    width: '100%',
    height: '10%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom:5
  },
  card: {
    flexDirection: 'row',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  cardAccountNumber: {
    fontSize: 15,
    opacity: 0.7,
  },
  modalContentStyle: {
    padding: 20,
  },
  ImgEmpty: {
    height: 170,
    width: 290,
  },
  bottomCardsText:{
    fontSize:20,
    marginBottom:10,
    marginTop:20
  },
});
