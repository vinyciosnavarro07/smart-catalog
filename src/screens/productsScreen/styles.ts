import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:10
  },
  card:{
    flexDirection:"row",
    marginBottom:10,
    backgroundColor:"#fff",
    padding:10,
    borderRadius:8,
    elevation:2
  },
  image:{
    width:80,
    height:80,
    marginRight:10
  },
  info:{
    justifyContent:"center",
    flex:1
  },
  title:{
    fontWeight:"bold"
  }
});