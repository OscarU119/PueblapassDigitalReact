import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebaseConfig";

export default function SaldoTarjeta({ route, navigation }) {

  const { idTarjeta } = route.params;
  const [saldo, setSaldo] = useState(0);

  useEffect(() => {

    // ✅ SIN espacio
    const tarjetaRef = doc(db, " Tarjetas", idTarjeta);

    const unsubscribe = onSnapshot(
      tarjetaRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          console.log("DATA:", data);

          setSaldo(data.Saldo || 0);
        } else {
          console.log("No existe la tarjeta");
        }
      },
      (error) => {
        console.log("Error:", error);
      }
    );

    return () => unsubscribe();

  }, []);

  return (

    <SafeAreaView style={styles.safeArea}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Saldo de Tarjeta</Text>

        <View style={{ width: 28 }} />
      </View>

      {/* 🔥 SCROLLVIEW */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>

        <View style={styles.container}>

          {/* TARJETA */}
          <View style={styles.card}>

            <Ionicons name="card" size={70} color="#7a1f2b" />

            <Text style={styles.saldo}>
              ${saldo.toFixed(3)}
            </Text>

            <Text style={styles.label}>
              Saldo Disponible
            </Text>

          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Resultado de Validacion', { idTarjeta })}
          >
            <Text style={styles.buttonText}>Resultado de Validación</Text>
          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({

  safeArea:{
    flex:1,
    backgroundColor:"#f4f6f8"
  },

  header:{
    backgroundColor:"#7a1f2b",
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
    paddingHorizontal:20,
    paddingVertical:18
  },

  headerTitle:{
    color:"#fff",
    fontSize:18,
    fontWeight:"bold"
  },

  // 🔥 NUEVO estilo para scroll
  scrollContainer:{
    flexGrow:1,
    justifyContent:"center",
    alignItems:"center",
    paddingBottom:40
  },

  container:{
    alignItems:"center"
  },

  card:{
    backgroundColor:"#fff",
    width:320,
    height:230,
    borderRadius:20,
    justifyContent:"center",
    alignItems:"center",
    elevation:5
  },

  saldo:{
    fontSize:48,
    fontWeight:"bold",
    marginTop:10,
    color:"#333"
  },

  label:{
    fontSize:18,
    color:"#555",
    marginTop:10
  },

  button:{
    backgroundColor:"#7a1f2b",
    width:320,
    height:50,
    borderRadius:15,
    justifyContent:"center",
    alignItems:"center",
    marginTop:30
  },

  buttonText:{
    color:"#fff",
    fontSize:18,
    fontWeight:"bold"
  }

});