import React, { useEffect, useState } from "react";
import { 
View, 
Text, 
TouchableOpacity, 
StyleSheet, 
SafeAreaView 
} from "react-native";

import { doc, getDoc } from "firebase/firestore";
import { db } from "../config/firebaseConfig";

export default function DatosTarjeta({ route, navigation }) {

const { idTarjeta } = route.params;

const [nombre, setNombre] = useState("");
const [estado, setEstado] = useState("");


useEffect(() => {
cargarDatos();
}, []);

const cargarDatos = async () => {

try {

const tarjetaRef = doc(db, " Tarjetas", idTarjeta);
const tarjetaSnap = await getDoc(tarjetaRef);

if (tarjetaSnap.exists()) {

const data = tarjetaSnap.data();

setNombre(data.NombreUsuario);
setEstado(data.Estado);

}

} catch (error) {
console.log(error);
}

};


return (

<SafeAreaView style={styles.container}>

{/* Header */}
<View style={styles.header}>
<Text style={styles.headerText}>Datos de Tarjeta</Text>
</View>

{/* Tarjeta */}
<View style={styles.card}>

<Text style={styles.text}>
<Text style={styles.bold}>ID de Tarjeta: </Text>
{idTarjeta}
</Text>

<Text style={styles.text}>
<Text style={styles.bold}>Nombre del Usuario: </Text>
{nombre}
</Text>

<Text style={styles.text}>
<Text style={styles.bold}>Estado de la Tarjeta: </Text>
{estado}
</Text>

</View>

<TouchableOpacity
style={styles.buttonPrimary}
onPress={() => navigation.navigate("Saldo", { idTarjeta })}
>
<Text style={styles.buttonText}>Consultar saldo</Text>
</TouchableOpacity>

{/* Botón volver */}
<TouchableOpacity 
style={styles.buttonSecondary} 
onPress={() => navigation.goBack()}
>
<Text style={styles.buttonText}>Volver</Text>
</TouchableOpacity>

</SafeAreaView>

);
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#f8f9fa",
alignItems:"center"
},

header:{
backgroundColor:"#7a1f2b",
width:"100%",
padding:18,
alignItems:"center"
},

headerText:{
color:"#fff",
fontSize:20,
fontWeight:"bold"
},

card:{
backgroundColor:"#fff",
width:"85%",
padding:20,
marginTop:30,
borderRadius:12,
elevation:3
},

text:{
fontSize:16,
marginBottom:10,
color:"#333"
},

bold:{
fontWeight:"bold"
},

buttonPrimary:{
backgroundColor:"#7a1f2b",
width:"85%",
height:50,
justifyContent:"center",
alignItems:"center",
borderRadius:12,
marginTop:25
},

buttonSecondary:{
backgroundColor:"#e0e0e0",
width:"85%",
height:50,
justifyContent:"center",
alignItems:"center",
borderRadius:12,
marginTop:15
},

buttonText:{
color:"#fff",
fontSize:18,
fontWeight:"bold"
}

});