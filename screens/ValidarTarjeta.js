import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert // Añadido para mejores avisos
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
// IMPORTACIONES CORREGIDAS: Se agregaron doc y getDoc
import { collection, query, where, getDocs, doc, getDoc } from "firebase/firestore"; 
import { db } from "../config/firebaseConfig";

export default function ValidarTarjeta({ navigation }) {
  const [idTarjeta, setIdTarjeta] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [valido, setValido] = useState(false);


const validarTarjeta = async () => {

try {

const tarjetaRef = doc(db, " Tarjetas", idTarjeta.trim());
const tarjetaSnap = await getDoc(tarjetaRef);

if (tarjetaSnap.exists()) {

const data = tarjetaSnap.data();

if (data.Estado === "activa") {

setMensaje("Tarjeta válida");
setValido(true);

setTimeout(() => {

navigation.navigate("Datos de la Tarjeta", {
idTarjeta: idTarjeta.trim()
});

}, 1000);

} else {

setMensaje("Tarjeta inactiva o bloqueada.");
setValido(false);

}

} else {

setMensaje("Tarjeta no encontrada.");
setValido(false);

}

} catch (error) {

console.log(error);
setMensaje("Error al conectar con la base de datos");

}

};

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Validación de Tarjeta</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.container}>
        {/* INPUT TARJETA */}
        <TextInput
          style={styles.input}
          placeholder="ID de tarjeta"
          value={idTarjeta}
          onChangeText={setIdTarjeta}
          autoCapitalize="characters" // Útil si tus IDs son en mayúsculas
        />

        {/* BOTON VALIDAR */}
        <TouchableOpacity style={styles.button} onPress={validarTarjeta}>
          <Text style={styles.buttonText}>Validar tarjeta</Text>
        </TouchableOpacity>

        {/* MENSAJE SISTEMA */}
        <View style={[styles.messageBox, valido && styles.messageBoxSuccess]}>
          <Text style={styles.messageText}>
            {mensaje || "Esperando lectura de tarjeta..."}
          </Text>
        </View>

        {/* ICONO CONFIRMACION */}
        {valido && (
          <View style={styles.successIcon}>
            <Ionicons name="checkmark" size={32} color="#fff" />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f4f6f8' },
  header: {
    backgroundColor: '#7a1f2b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18
  },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  container: { padding: 25 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 20
  },
  button: {
    backgroundColor: '#7a1f2b',
    height: 50,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  messageBox: { backgroundColor: '#eeeeee', padding: 15, borderRadius: 12, marginBottom: 40 },
  messageBoxSuccess: { backgroundColor: '#e8f5e9', borderColor: '#4CAF50', borderWidth: 1 },
  messageText: { fontSize: 16, color: '#333', textAlign: 'center' },
  successIcon: {
    alignSelf: 'center',
    backgroundColor: '#4CAF50',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center'
  }
});