import React, {useEffect, useState} from "react";

import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import AsyncStorage from 
"@react-native-async-storage/async-storage";


export default function ProfileScreen(){

  const [user,setUser] = useState(null);


  useEffect(()=>{

    const getUser = async()=>{

      const data = await AsyncStorage.getItem("user");

      if(data){
        setUser(JSON.parse(data));
      }

    };


    getUser();

  },[]);



  if(!user){
    return(
      <View style={styles.container}>
        <Text>
          Loading...
        </Text>
      </View>
    );
  }



  return(

    <View style={styles.container}>


      <View style={styles.card}>


        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user.username 
             ? user.username[0].toUpperCase()
              : "U"}
          </Text>
        </View>


        <Text style={styles.title}>
          Profile
        </Text>


        <Text style={styles.label}>
          Username
        </Text>

        <Text style={styles.value}>
          {user.username}
        </Text>



        <Text style={styles.label}>
          Full Name
        </Text>

        <Text style={styles.value}>
          {user.name}
        </Text>



        <Text style={styles.label}>
          Email
        </Text>

        <Text style={styles.value}>
          {user.email}
        </Text>


      </View>


    </View>

  );

}



const styles = StyleSheet.create({

container:{
 flex:1,
 backgroundColor:"#F4F7FB",
 justifyContent:"center",
 padding:25,
},


card:{
 backgroundColor:"#fff",
 padding:30,
 borderRadius:20,
 elevation:5,
},


avatar:{
 width:100,
 height:100,
 borderRadius:50,
 backgroundColor:"#2563EB",
 justifyContent:"center",
 alignItems:"center",
 alignSelf:"center",
 marginBottom:20,
},


avatarText:{
 color:"#fff",
 fontSize:40,
 fontWeight:"bold",
},


title:{
 fontSize:28,
 fontWeight:"bold",
 textAlign:"center",
 marginBottom:30,
},


label:{
 color:"#6B7280",
 fontSize:15,
 marginTop:15,
},


value:{
 fontSize:18,
 fontWeight:"600",
 color:"#111827",
},


});