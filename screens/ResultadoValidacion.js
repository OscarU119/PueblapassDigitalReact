import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../config/firebaseConfig";
import { Ionicons } from "@expo/vector-icons";

export default function ValidacionViaje({ route, navigation }) {
  // 1. Obtención segura de parámetros
  const idTarjeta = route?.params?.idTarjeta;

  const [mensaje, setMensaje] = useState("Validando...");
  const [color, setColor] = useState("#64748b"); // Color gris mientras carga
  const [icono, setIcono] = useState("time-outline");
  const [cargando, setCargando] = useState(true);

  const tarifa = 7.5;

  const validarViaje = async () => {
    if (!idTarjeta) {
      setMensaje("Error: ID de tarjeta no proporcionado");
      setColor("#dc2626");
      setIcono("alert-circle");
      setCargando(false);
      return;
    }

    try {
      const tarjetaRef = doc(db, " Tarjetas", idTarjeta);
      const tarjetaSnap = await getDoc(tarjetaRef);

      if (tarjetaSnap.exists()) {
        const data = tarjetaSnap.data();

        if (data.Saldo >= tarifa) {
          const nuevoSaldo = data.Saldo - tarifa;
          await updateDoc(tarjetaRef, { Saldo: nuevoSaldo });
          
          setMensaje("Viaje autorizado Saldo suficiente");
          setColor("#16a34a"); // Verde
          setIcono("checkmark-circle");
        } else {
          setMensaje("Saldo insuficiente");
          setColor("#dc2626"); // Rojo
          setIcono("close-circle");
        }
      } else {
        setMensaje("Tarjeta no encontrada");
        setColor("#dc2626");
        setIcono("close-circle");
      }
    } catch (error) {
      console.log(error);
      setMensaje("Error de conexión");
      setColor("#dc2626");
      setIcono("alert-circle");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    validarViaje();
  }, [idTarjeta]);

  return (
    <View style={styles.container}>
      {cargando ? (
        <ActivityIndicator size="large" color="#2563eb" />
      ) : (
        <>
          <View style={[styles.icono, { backgroundColor: color }]}>
            <Ionicons name={icono} size={60} color="white" />
          </View>
          <Text style={[styles.texto, { color: color }]}>{mensaje}</Text>
        </>
      )}

      <View style={styles.botones}>
        <TouchableOpacity style={styles.boton} onPress={() => navigation.navigate("Principal")}>
          <Text>Ir a Inicio</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}



const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"#fff"
},

icono:{
width:80,
height:80,
borderRadius:40,
backgroundColor:"#22c55e",
justifyContent:"center",
alignItems:"center",
marginBottom:20
},

texto:{
fontSize:20,
fontWeight:"bold",
textAlign:"center"
},

botones:{
flexDirection:"row",
marginTop:40
},

boton:{
borderWidth:1,
padding:10,
marginRight:20
},

botonCancelar:{
backgroundColor:"#2563eb",
padding:10
}

});