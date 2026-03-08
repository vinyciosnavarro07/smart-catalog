import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
    flex: 1,
  },
  topHalf: {
    flex: 1,
    backgroundColor: "#1976d2", // azul
  },
  bottomHalf: {
    flex: 1,
    backgroundColor: "#fff",   // branco
    padding: 20,
    alignItems: "center",
  },
  title:{
    fontSize:26,
    marginBottom:30,
    textAlign:"center"
  },
  input:{
    borderWidth:1,
    padding:10,
    marginBottom:10,
    borderRadius:5,
    width:"50%"
  },
  button:{
    backgroundColor:"#000",
    padding:12,
    borderRadius:5,
    width:"50%"
  },
  buttonText:{
    color:"#fff",
    textAlign:"center"
  }
})