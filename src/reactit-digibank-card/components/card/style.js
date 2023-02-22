import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  cardContainer: {
    backgroundColor: 'red',
    width: '100%',
    height: '40%',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    marginTop: 10,
  },
  backgroundCard: {
    height: 230,
    width: '100%',
    justifyContent: 'flex-end',
  },
  VerticalbackgroundCard: {
    height: 350,
    transform: [{ rotate: '-90deg' }],
  },
  cardName: {
    marginLeft: 40,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  cardNameAbove: {
    marginLeft: 20,
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  bottomCard: {
    flexDirection: 'row',
    marginLeft: 40,
    marginBottom: 20,
    justifyContent: 'space-around',
    width: '40%',
  },
  bottomCardTextPrimary: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  bottomCardTextSecondary: {
    fontSize: 12,
    fontWeight: 'bold',
  },

});
