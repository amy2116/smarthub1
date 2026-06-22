import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { io } from "socket.io-client";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";


const socket = io(
  "https://smarthub-backend-gykc.onrender.com"
);


export default function DiscussionDetailsScreen({route}){


const {channel} = route.params;


const [message,setMessage] = useState("");

const [messages,setMessages] = useState([]);

const [user,setUser] = useState(null);



useEffect(()=>{


const loadUser = async()=>{

const data = await AsyncStorage.getItem("user");


if(data){

setUser(JSON.parse(data));

}

};


loadUser();



const loadMessages = async()=>{

try{


const res = await axios.get(

`https://smarthub-backend-gykc.onrender.com/api/messages/${channel._id}`

);


setMessages(res.data);


}catch(err){

console.log(err);

}

};


loadMessages();




socket.emit(
"joinChannel",
channel._id
);



socket.on(
"receiveMessage",
(data)=>{


setMessages(prev=>[

...prev,

data

]);


}

);



return()=>{

socket.off(
"receiveMessage"
);

};


},[]);





const sendMessage = ()=>{


if(!message.trim()) return;


const data = {


channelId:channel._id,


text:message,


username:user.username,


studentName:user.name,


userId:user._id,


sender:"me"


};



socket.emit(
"sendMessage",
data
);



setMessages(prev=>[

...prev,

data

]);



setMessage("");


};






return(

 <KeyboardAvoidingView
    style={styles.container}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
  >


<LinearGradient

colors={[
"#667EEA",
"#764BA2"
]}

style={styles.header}


>


<Text style={styles.headerTitle}>

{channel.name}

</Text>


<Text style={styles.headerSubtitle}>

Campus discussion channel

</Text>


</LinearGradient>




<FlatList

data={messages}


keyExtractor={(item,index)=>
index.toString()
}


renderItem={({item})=>(


<View

style={[

styles.messageBox,


item.userId === user?._id

?

styles.myMessage

:

styles.otherMessage


]}


>


<Text style={styles.username}>

{item.username}

</Text>


<Text style={styles.messageText}>

{item.text}

</Text>


</View>


)}


/>






<View style={styles.inputContainer}>


<TextInput
  style={styles.input}
  placeholder="Type a message..."
  value={message}
  onChangeText={setMessage}
  multiline
/>



<TouchableOpacity

onPress={sendMessage}

>


<LinearGradient

colors={[
"#667EEA",
"#764BA2"
]}

style={styles.sendButton}


>


<Text style={styles.sendText}>

Send

</Text>


</LinearGradient>


</TouchableOpacity>


</View>



</KeyboardAvoidingView>


);


}







const styles = StyleSheet.create({


container:{
flex:1,
backgroundColor:"#EEF4FF",
},


header:{
paddingTop:50,
paddingBottom:20,
paddingHorizontal:20,
},


headerTitle:{
fontSize:24,
fontWeight:"bold",
color:"white",
},


headerSubtitle:{
color:"white",
},


messageBox:{
padding:12,
margin:8,
borderRadius:15,
maxWidth:"75%",
},


myMessage:{
alignSelf:"flex-end",
backgroundColor:"#667EEA",
},


otherMessage:{
alignSelf:"flex-start",
backgroundColor:"#E5E7EB",
},


username:{
fontWeight:"bold",
marginBottom:5,
},


messageText:{
fontSize:16,
color:"#111",
},


inputContainer:{
flexDirection:"row",
padding:10,
backgroundColor:"white",
},


input:{
flex:1,
backgroundColor:"#F1F5F9",
borderRadius:20,
padding:12,
},


sendButton:{
padding:14,
borderRadius:20,
marginLeft:10,
},


sendText:{
color:"white",
fontWeight:"bold",
}


});