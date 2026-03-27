import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert, 
  ActivityIndicator
} from 'react-native';
import { db } from '../config/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

export default function LoginAdmin({ navigation }) {

  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // 🔐 MÉTRICAS
  const [intentos, setIntentos] = useState(0);
  const [bloqueadoHasta, setBloqueadoHasta] = useState(null);
  const [tiempoRestante, setTiempoRestante] = useState(0);

  const CLAVE_SEGURIDAD = "12345";

  // ⏳ CONTADOR EN TIEMPO REAL
  useEffect(() => {
    let intervalo = null;

    if (bloqueadoHasta) {
      intervalo = setInterval(() => {
        const ahora = Date.now();
        const restante = Math.ceil((bloqueadoHasta - ahora) / 1000);

        if (restante <= 0) {
          clearInterval(intervalo);
          setBloqueadoHasta(null);
          setTiempoRestante(0);
        } else {
          setTiempoRestante(restante);
        }
      }, 1000);
    }

    return () => clearInterval(intervalo);
  }, [bloqueadoHasta]);

  const handleLogin = async () => {

    const ahora = Date.now();

    // 🔒 BLOQUEO ACTIVO
    if (bloqueadoHasta && ahora < bloqueadoHasta) {
      return;
    }

    if (!usuario.trim() || !password.trim()) {
      Alert.alert("Error", "Por favor completa todos los campos");
      return;
    }

    setLoading(true);

    try {

      // 🔑 CLAVE MAESTRA
      if (password === CLAVE_SEGURIDAD) {
        console.log("🟡 ACCESO POR CLAVE DE SEGURIDAD");
        setIntentos(0);
        navigation.navigate('Principal');
        return;
      }

      const docRef = doc(db, "AutenticacionAdmin", "Admin_01");
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        Alert.alert("Error", "Administrador no encontrado");
        return;
      }

      const data = docSnap.data();

      const usuarioInput = usuario.trim().toLowerCase();
      const correoBD = (data.Correo || "").trim().toLowerCase();

      const numeroContrasena = parseInt(password.trim(), 10);

      if (isNaN(numeroContrasena)) {
        Alert.alert("Error", "La contraseña debe ser numérica");
        return;
      }

      const passwordHex = numeroContrasena.toString(16).toLowerCase();
      const passwordBD = (data.Contrasena || "").trim().toLowerCase();

      // ✅ LOGIN OK
      if (usuarioInput === correoBD && passwordHex === passwordBD) {

        console.log("✅ LOGIN EXITOSO");

        setIntentos(0);
        navigation.navigate('Principal');

      } else {

        const nuevosIntentos = intentos + 1;
        setIntentos(nuevosIntentos);

        console.log("❌ LOGIN FALLIDO", nuevosIntentos);

        if (nuevosIntentos >= 3) {
          const bloqueo = Date.now() + 15000;

          setBloqueadoHasta(bloqueo);
          setIntentos(0);

          Alert.alert("Bloqueado", "Espera 15 segundos");
        } else {
          Alert.alert(
            "Acceso denegado", 
            `Intentos: ${nuevosIntentos}/3`
          );
        }
      }

    } catch (error) {
      console.error("🔥 ERROR:", error);
      Alert.alert("Error", "Fallo crítico");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{flex:1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          
          <View style={styles.header}>
            <Text style={styles.headerText}>PueblaPass Digital – Administrador</Text>
          </View>

          <Text style={styles.title}>Iniciar Sesión</Text>

          <Text style={styles.label}>Correo Electrónico</Text>
          <TextInput
            style={styles.input}
            placeholder="ejemplo@correo.com"
            value={usuario}
            onChangeText={setUsuario}
            autoCapitalize="none"
            keyboardType="email-address" 
          />

          <Text style={styles.label}>Contraseña (Numérica)</Text>
          <TextInput
            style={styles.input}
            placeholder="Introduce los dígitos"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            keyboardType="numeric"
          />

          <TouchableOpacity 
            style={[styles.buttonLogin, loading && { opacity: 0.7 }]} 
            onPress={handleLogin}
            disabled={loading || (bloqueadoHasta && tiempoRestante > 0)}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Entrar</Text>
            )}
          </TouchableOpacity>

          {/* 🔐 PANEL VISUAL */}
          <View style={{
            marginTop:20,
            padding:15,
            borderRadius:12,
            width:'100%',
            backgroundColor: bloqueadoHasta ? '#fee2e2' : '#f1f5f9'
          }}>

            <Text style={{fontWeight:'bold'}}>🔐 Estado de seguridad</Text>

            <Text>Intentos: {intentos}/3</Text>

            {intentos === 2 && !bloqueadoHasta && (
              <Text style={{color:'#b45309'}}>
                ⚠️ Último intento antes de bloqueo
              </Text>
            )}

            {bloqueadoHasta && (
              <Text style={{color:'#dc2626'}}>
                ⛔ Bloqueado: {tiempoRestante}s
              </Text>
            )}

            {!bloqueadoHasta && intentos === 0 && (
              <Text style={{color:'#16a34a'}}>
                ✅ Sistema seguro
              </Text>
            )}

            <Text style={{marginTop:8, fontSize:12, color:'#6b7280'}}>
              💡 Clave de seguridad activa
            </Text>

          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// 🎨 ESTILOS ORIGINALES
const styles = StyleSheet.create({
  safeArea:{ flex:1, backgroundColor:'#f8f9fa' },
  container: {
    flexGrow:1,
    paddingHorizontal:25,
    justifyContent:'center',
    alignItems:'center',
    paddingVertical:30
  },
  header: {
    backgroundColor:'#7a1f2b',
    paddingVertical:18,
    paddingHorizontal:20,
    borderRadius:12,
    marginBottom:30,
    width:'100%',
    alignItems:'center'
  },
  headerText:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold',
    textAlign:'center'
  },
  title:{
    fontSize:24,
    fontWeight:'bold',
    color:'#1f2937',
    marginBottom:25,
    textAlign:'center'
  },
  label:{
    fontSize:14,
    color:'#4b5563',
    marginTop:15,
    marginBottom:5,
    alignSelf:'flex-start'
  },
  input:{
    backgroundColor:'#fff',
    borderColor:'#d3d3d3',
    borderWidth:1,
    borderRadius:15,
    paddingHorizontal:15,
    height:50,
    width:'100%',
    marginBottom:15,
    shadowColor:'#000',
    shadowOpacity:0.05,
    shadowOffset:{width:0,height:2},
    shadowRadius:5,
    elevation:2
  },
  buttonLogin:{
    backgroundColor:'#7a1f2b',
    height:50,
    borderRadius:15,
    justifyContent:'center',
    alignItems:'center',
    marginTop:25,
    width:'100%',
    shadowColor:'#000',
    shadowOpacity:0.1,
    shadowOffset:{width:0,height:4},
    shadowRadius:6,
    elevation:3
  },
  buttonText:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold'
  }
});