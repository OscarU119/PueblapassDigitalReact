import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ImageBackground
} from 'react-native';

export default function Home({ navigation }) {

  return (
    <SafeAreaView style={styles.safeArea}>

      <ImageBackground
        source={{ uri: 'https://assets.intoleranciadiario.com/media/images/jennifer-1-7-1-1729005228878.png' }}
        style={styles.background}
        resizeMode="cover"
      >

        <View style={styles.overlay}>

          {/* 🔥 HEADER */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>PueblaPass Digital</Text>
          </View>

          {/* CONTENIDO */}
          <View style={styles.container}>
            
            <Text style={styles.title}>Bienvenido</Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate('Inicio de Sesion')}
            >
              <Text style={styles.buttonText}>Iniciar sesión</Text>
            </TouchableOpacity>

          </View>

          {/* 🔥 FOOTER */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>© 2026 PueblaPass Digital</Text>
          </View>

        </View>

      </ImageBackground>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1
  },

  background: {
    flex: 1
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)'
  },

  /* 🔥 HEADER */
  header: {
    backgroundColor: '#7a1f2b',
    paddingVertical: 18,
    alignItems: 'center'
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  },

  /* CONTENIDO */
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 40
  },

  /* 🔥 BOTÓN MEJORADO */
  button: {
    backgroundColor: '#7a1f2b',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 15,

    borderWidth: 2,          // 🔥 IMPORTANTE
    borderColor: '#fff',     // 🔥 BORDE BLANCO

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },

  /* 🔥 FOOTER */
  footer: {
    backgroundColor: '#7a1f2b',
    padding: 10,
    alignItems: 'center'
  },

  footerText: {
    color: '#fff',
    fontSize: 14
  }

});