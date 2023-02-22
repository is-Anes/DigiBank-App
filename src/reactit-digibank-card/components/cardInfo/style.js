import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  option: {
    width: '95%',
    height:  65,
    marginTop: 20,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    borderTopLeftRadius: 15,
    alignSelf:'center',
    borderTopRightRadius: 15,
    flexDirection: 'row',
    paddingLeft: 10,
    paddingRight: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    
    elevation: 2,
  },
  optionText: {
    fontSize: 18,
    marginLeft: 10,
    fontWeight: '600',
  },
  optionSubText: {
    fontSize: 12,
    marginLeft: 10,
    marginTop: 5,
    fontWeight: '600',
  },
  checkbox: {
    alignSelf: "center",
  },
});
