import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView 
} from "react-native";
import { db } from "../config/firebaseConfig";
import { doc, getDoc, Timestamp } from "firebase/firestore";

export default function DetalleTransaccion({ route, navigation }) {
  const { id } = route.params;
  const [transaccion, setTransaccion] = useState(null);
  const [usuario, setUsuario] = useState("Desconocido");

  useEffect(() => {
    const fetchTransaccion = async () => {
      try {
        // Obtener la transacción
        const docRef = doc(db, "Transacciones", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setTransaccion(data);

          // Obtener el nombre del usuario desde la colección Tarjetas
          if (data.Tarjeta) {
            const tarjetaRef = doc(db, " Tarjetas", data.Tarjeta);
            const tarjetaSnap = await getDoc(tarjetaRef);
            if (tarjetaSnap.exists()) {
              setUsuario(tarjetaSnap.data().NombreUsuario || "Desconocido");
            }
          }
        } else {
          console.log("Transacción no encontrada");
        }
      } catch (error) {
        console.log("Error al obtener transacción o usuario:", error);
      }
    };

    fetchTransaccion();
  }, [id]);

  if (!transaccion) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.loadingText}>Cargando transacción...</Text>
      </SafeAreaView>
    );
  }

  const fecha = transaccion.Fecha instanceof Timestamp
    ? transaccion.Fecha.toDate().toLocaleString()
    : transaccion.Fecha;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Detalle de Transacción</Text>
        </View>

        {/* Tarjeta de detalle */}
        <View style={styles.card}>
          <Text style={styles.labelBold}>ID de Transacción:</Text>
          <Text style={styles.label}>{id}</Text>

          <Text style={styles.labelBold}>Tarjeta:</Text>
          <Text style={styles.label}>{transaccion.Tarjeta}</Text>

          <Text style={styles.labelBold}>Usuario:</Text>
          <Text style={styles.label}>{usuario}</Text>

          <Text style={styles.labelBold}>Fecha:</Text>
          <Text style={styles.label}>{fecha}</Text>

          <Text style={styles.labelBold}>Saldo Antes:</Text>
          <Text style={styles.label}>${transaccion.SaldoAntes?.toFixed(2) || "0.00"}</Text>

          <Text style={styles.labelBold}>Saldo Después:</Text>
          <Text style={styles.label}>${transaccion.SaldoDespues?.toFixed(2) || "0.00"}</Text>
        </View>

        {/* Botón volver */}
       <TouchableOpacity 
               style={styles.button} 
               onPress={() => navigation.navigate("Historial de Viajes")}
             >
               <Text style={styles.buttonText}>Volver a historial</Text>
             </TouchableOpacity>
      </ScrollView>

      {/* Pie de página */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Puebla's Pass</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f4f6f8" },
  scrollContainer: { paddingBottom: 100, alignItems: "center" },
  header: {
    width: "100%",
    backgroundColor: "#7a1f2b",
    paddingVertical: 18,
    justifyContent: "center",
    alignItems: "center"
  },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  card: {
    backgroundColor: "#fff",
    width: "90%",
    borderRadius: 20,
    marginTop: 20,
    padding: 20,
    elevation: 3
  },
  labelBold: { fontSize: 16, fontWeight: "bold", color: "#333", marginTop: 10 },
  label: { fontSize: 16, color: "#333" },
  button: {
    backgroundColor: "#7a1f2b",
    width: "90%",
    height: 52,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 50,
    backgroundColor: "#7a1f2b",
    justifyContent: "center",
    alignItems: "center"
  },
  footerText: { color: "#fff", fontSize: 14 },
  loadingText: { textAlign: "center", marginTop: 50, fontSize: 16 }
});