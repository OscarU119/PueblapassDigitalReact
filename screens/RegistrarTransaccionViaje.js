import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView 
} from "react-native";

import { db } from "../config/firebaseConfig";
import { doc, getDoc, Timestamp } from "firebase/firestore";

export default function RegistroTransaccion({ navigation }) {
  const [transaccion, setTransaccion] = useState(null);

  useEffect(() => {
    const fetchTransaccion = async () => {
      try {
        // ❌ ¡Quitar espacio extra en el nombre de la colección!
       const docRef = doc(db, "Transacciones", " transaccion_001");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setTransaccion(docSnap.data());
        } else {
          console.log("No se encontró la transacción");
        }
      } catch (error) {
        console.log("Error al obtener la transacción:", error);
      }
    };

    fetchTransaccion();
  }, []);

  if (!transaccion) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={{ textAlign: "center", marginTop: 50 }}>
          Cargando transacción...
        </Text>
      </SafeAreaView>
    );
  }

  // Convertir Timestamp a fecha legible si es Timestamp
  const fecha = transaccion.Fecha instanceof Timestamp
    ? transaccion.Fecha.toDate().toLocaleString()
    : transaccion.Fecha;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ width: 28 }} />
        <Text style={styles.headerTitle}>Registro de Transacción</Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Mensaje de confirmación */}
      <View style={styles.confirmCard}>
        <Text style={styles.confirmText}>Transacción registrada correctamente</Text>
      </View>

      {/* Tarjeta con datos */}
      <View style={styles.card}>
        <Text style={styles.label}>
          <Text style={{ fontWeight: "bold" }}>ID de Tarjeta: </Text>
          {transaccion.Tarjeta}
        </Text>
        <Text style={styles.label}>
          <Text style={{ fontWeight: "bold" }}>Fecha del Viaje: </Text>
          {fecha}
        </Text>
        <Text style={styles.label}>
          <Text style={{ fontWeight: "bold" }}>Saldo Restante: </Text>
          ${transaccion.SaldoDespues.toFixed(2)}
        </Text>
      </View>

      {/* Botón de volver */}
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.navigate("Principal")}
      >
        <Text style={styles.buttonText}>Volver al dashboard</Text>
      </TouchableOpacity>
    
    </SafeAreaView>
  );
}

// Estilos según tu mockup
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f4f6f8" },
  header: {
    backgroundColor: "#7a1f2b",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 18
  },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  confirmCard: {
    backgroundColor: "#dbb0af",
    marginHorizontal: 32,
    marginTop: 20,
    borderRadius: 15,
    height: 48,
    justifyContent: "center",
    paddingHorizontal: 15
  },
  confirmText: { color: "#fff", fontSize: 16 },
  card: {
    backgroundColor: "#fff",
    width: 343,
    borderRadius: 20,
    marginHorizontal: 32,
    marginTop: 20,
    padding: 20,
    elevation: 5
  },
  label: { fontSize: 16, color: "#333", marginBottom: 10 },
  button: {
    backgroundColor: "#7a1f2b",
    width: 343,
    height: 52,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 32,
    marginTop: 30
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" }
});