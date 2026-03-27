import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  TextInput,
  Alert
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { db } from '../config/firebaseConfig';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export default function Perfil({ navigation }) {

  const [foto, setFoto] = useState('');
  const [urlInput, setUrlInput] = useState('');

  const userId = "Admin_01";

  useEffect(() => {
    obtenerPerfil();
  }, []);

  const obtenerPerfil = async () => {
    try {
      const docRef = doc(db, "AutenticacionAdmin", userId); 
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setFoto(data.foto || '');
      }
    } catch (error) {
      console.log("Error al cargar:", error);
    }
  };

  const guardarURL = async () => {
    if (!urlInput.trim()) {
      Alert.alert("Error", "Ingresa una URL válida");
      return;
    }

    try {
      const docRef = doc(db, "AutenticacionAdmin", userId); 
      await updateDoc(docRef, {
        foto: urlInput
      });

      setFoto(urlInput);
      setUrlInput('');

      Alert.alert("Éxito", "Foto actualizada correctamente");
    } catch (error) {
      console.log("Error al guardar:", error);
      Alert.alert("Error", "No se pudo guardar");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() =>navigation.navigate('Principal')}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Perfil</Text>

        <View style={{ width: 28 }} />
      </View>

      <View style={styles.container}>

        {/* FOTO */}
        {foto ? (
          <Image source={{ uri: foto }} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="person" size={50} color="#999" />
          </View>
        )}

        {/* INPUT */}
        <TextInput
          style={styles.input}
          placeholder="Pega la URL de tu imagen"
          value={urlInput}
          onChangeText={setUrlInput}
        />

        {/* BOTÓN */}
        <TouchableOpacity style={styles.button} onPress={guardarURL}>
          <Text style={styles.buttonText}>Guardar Foto</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea:{
    flex:1,
    backgroundColor:'#f4f6f8'
  },

  header:{
    backgroundColor:'#7a1f2b',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    paddingHorizontal:20,
    paddingVertical:18
  },

  headerTitle:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold'
  },

  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    padding:20
  },

  image:{
    width:150,
    height:150,
    borderRadius:75,
    marginBottom:20
  },

  placeholder:{
    width:150,
    height:150,
    borderRadius:75,
    backgroundColor:'#ddd',
    justifyContent:'center',
    alignItems:'center',
    marginBottom:20
  },

  input:{
    backgroundColor:'#fff',
    borderColor:'#ccc',
    borderWidth:1,
    borderRadius:15,
    paddingHorizontal:15,
    height:50,
    width:'100%',
    marginBottom:15
  },

  button:{
    backgroundColor:'#7a1f2b',
    height:50,
    borderRadius:15,
    justifyContent:'center',
    alignItems:'center',
    width:'100%'
  },

  buttonText:{
    color:'#fff',
    fontSize:16,
    fontWeight:'bold'
  }

});