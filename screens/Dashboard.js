import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
View,
Text,
TouchableOpacity,
StyleSheet,
SafeAreaView,
ScrollView,
Image,
Alert
} from 'react-native';

import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { db } from '../config/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';
import { useFocusEffect } from '@react-navigation/native';

export default function Dashboard({ navigation }) {

  const [foto, setFoto] = useState('');
  const userId = "Admin_01";

  // 🔐 INACTIVIDAD
  const timeoutRef = useRef(null);
  const tiempoInactividad = 60 * 1000000;

  // 🔥 NUEVOS ESTADOS VISUALES
  const [expirando, setExpirando] = useState(false);
  const [tiempoRestante, setTiempoRestante] = useState(null);

  // 🔥 TIMER
  const resetTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {

      // 🔴 MOSTRAR AVISO
      setExpirando(true);
      setTiempoRestante(5);

      let contador = 5;

      const intervalo = setInterval(() => {
        contador--;

        if (contador <= 0) {
          clearInterval(intervalo);

          navigation.reset({
            index: 0,
            routes: [{ 
              name: 'Inicio de Sesion',
              params: { motivo: 'inactividad' }
            }],
          });

        } else {
          setTiempoRestante(contador);
        }

      }, 1000);

    }, tiempoInactividad);
  };

  // 🔥 INTERACCIÓN
  const handleUserInteraction = () => {
    setExpirando(false);
    setTiempoRestante(null);
    resetTimer();
  };

  // 🔥 ACTIVAR TIMER
  useFocusEffect(
    useCallback(() => {
      resetTimer();

      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };
    }, [])
  );

  // 🔥 CARGAR FOTO
  useFocusEffect(
    useCallback(() => {
      obtenerFoto();
    }, [])
  );

  const obtenerFoto = async () => {
    try {
      const docRef = doc(db, "AutenticacionAdmin", userId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setFoto(data.foto || '');
      }
    } catch (error) {
      console.log("Error al cargar foto:", error);
    }
  };

  // MENU
  const handleOpenMenu = () => {
    handleUserInteraction();

    if (navigation.openDrawer) {
      navigation.openDrawer();
    } else {
      Alert.alert("Aviso", "El menú lateral no está configurado.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleOpenMenu}>
          <Ionicons name="menu" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>PueblaPass Digital</Text>

        <TouchableOpacity 
          onPress={() => {
            handleUserInteraction();
            navigation.navigate('Perfil');
          }}
        >
          {foto ? (
            <Image source={{ uri: foto }} style={styles.profileImage} />
          ) : (
            <Ionicons name="person-circle-outline" size={28} color="#fff" />
          )}
        </TouchableOpacity>
      </View>

      {/* 🔴 AVISO DE INACTIVIDAD */}
      {expirando && (
        <View style={{
          backgroundColor:'#fee2e2',
          padding:12,
          margin:10,
          borderRadius:10,
          borderWidth:1,
          borderColor:'#dc2626'
        }}>
          <Text style={{color:'#991b1b', fontWeight:'bold'}}>
            ⛔ Sesión por expirar
          </Text>

          <Text style={{color:'#991b1b'}}>
            Serás redirigido en {tiempoRestante}s por inactividad
          </Text>
        </View>
      )}

      <ScrollView 
        contentContainerStyle={styles.container}
        onTouchStart={handleUserInteraction}
      >
        
        <TouchableOpacity
          style={styles.card}
          onPress={() => {
            handleUserInteraction();
            navigation.navigate('Validar Tarjeta');
          }}
        >
          <FontAwesome5 name="credit-card" size={40} color="#7a1f2b" />
          <Text style={styles.cardText}>Validar tarjeta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => {
            handleUserInteraction();
            navigation.navigate('Registrar Transaccion de Viaje');
          }}
        >
          <FontAwesome5 name="bus" size={40} color="#7a1f2b" />
          <Text style={styles.cardText}>Registrar viaje</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => {
            handleUserInteraction();
            navigation.navigate('Historial de Viajes');
          }}
        >
          <FontAwesome5 name="history" size={40} color="#7a1f2b" />
          <Text style={styles.cardText}>Historial de viajes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => {
            handleUserInteraction();
            navigation.navigate('Reportes');
          }}
        >
          <FontAwesome5 name="chart-bar" size={40} color="#7a1f2b" />
          <Text style={styles.cardText}>Reportes del sistema</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => {
            handleUserInteraction();
            navigation.navigate('Anomalias');
          }}
        >
          <FontAwesome5 name="desktop" size={40} color="#7a1f2b" />
          <Text style={styles.cardText}>Monitoreo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => {
            handleUserInteraction();
            navigation.navigate('Alertas');
          }}
        >
          <Ionicons name="warning" size={40} color="#7a1f2b" />
          <Text style={styles.cardText}>Alertas</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 PueblaPass Digital</Text>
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
padding:20,
paddingBottom:80
},

card:{
backgroundColor:'#fff',
height:120,
borderRadius:20,
justifyContent:'center',
alignItems:'center',
marginBottom:20,
shadowColor:'#000',
shadowOpacity:0.1,
shadowOffset:{width:0,height:4},
shadowRadius:6,
elevation:4
},

cardText:{
marginTop:10,
fontSize:16,
fontWeight:'bold',
color:'#333'
},

profileImage:{
width:35,
height:35,
borderRadius:20,
borderWidth:2,
borderColor:'#fff'
},

footer:{
position:'absolute',
bottom:0,
width:'100%',
backgroundColor:'#7a1f2b',
padding:10,
alignItems:'center'
},

footerText:{
color:'#fff',
fontSize:14
}

});