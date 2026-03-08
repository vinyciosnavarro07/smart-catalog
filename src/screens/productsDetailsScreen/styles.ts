import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:20,
    justifyContent:"center",
    alignItems:"center"
  },
  image:{
    width:250,
    height:250,
    resizeMode:"cover",
    marginBottom:20,
    borderWidth:2,
    borderColor:"#1976d2",
    borderRadius:125
  },
  title:{
    fontSize:22,
    fontWeight:"bold",
    marginBottom:10
  },
  description:{
    marginBottom:15
  },
  price:{
    fontSize:18,
    fontWeight:"bold"
  },
  discount:{
    color:"green"
  },
   rating: {
    fontSize: 18,
    fontWeight:"bold",
    marginBottom: 15
  },
});