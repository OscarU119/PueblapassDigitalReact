import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput
} from "react-native";
import { db } from "../config/firebaseConfig";
import { doc, getDoc, Timestamp } from "firebase/firestore";
import { FontAwesome5 } from "@expo/vector-icons";

export default function Reportes({ navigation }) {
  const [reporte, setReporte] = useState(null);
  const [reporteID, setReporteID] = useState(""); // Para almacenar el ID ingresado
  const [loading, setLoading] = useState(false);

  const fetchReporte = async () => {
    if (!reporteID.trim()) return alert("Ingresa un ID de reporte válido");
    setLoading(true);
    try {
      const docRef = doc(db, "Reportes", reporteID);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setReporte(docSnap.data());
      } else {
        alert("Reporte no encontrado");
        setReporte(null);
      }
    } catch (error) {
      console.log("Error al obtener reporte:", error);
      alert("Ocurrió un error al buscar el reporte");
    } finally {
      setLoading(false);
    }
  };

  const formatFecha = (fecha) => {
    if (fecha instanceof Timestamp) {
      return fecha.toDate().toLocaleString();
    }
    return fecha || "-";
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Reportes</Text>
        </View>

        {/* Input para buscar ID */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.input}
            placeholder="Ingrese ID del reporte"
            value={reporteID}
            onChangeText={setReporteID}
          />
          <TouchableOpacity style={styles.searchButton} onPress={fetchReporte}>
            <Text style={styles.searchButtonText}>Buscar</Text>
          </TouchableOpacity>
        </View>

        {/* Mostrar reporte solo si existe */}
        {loading && <Text style={styles.loadingText}>Cargando reporte...</Text>}

        {reporte && !loading && (
          <>
            {/* Tarjeta 1: Número total de viajes */}
            <View style={styles.card}>
              <FontAwesome5 name="route" size={48} color="#7a1f2b" style={styles.icon} />
              <Text style={styles.cardTitle}>Número total de viajes</Text>
              <Text style={styles.cardNumber}>{reporte.TotalViajes}</Text>
            </View>

            {/* Tarjeta 2: Fecha */}
            <View style={styles.card}>
              <FontAwesome5 name="credit-card" size={48} color="#7a1f2b" style={styles.icon} />
              <Text style={styles.cardTitle}>Fecha</Text>
              <Text style={styles.cardNumber}>{formatFecha(reporte.Fecha)}</Text>
            </View>

            {/* Tarjeta 3: Ingresos */}
            <View style={styles.card}>
              <FontAwesome5 name="calendar-day" size={48} color="#7a1f2b" style={styles.icon} />
              <Text style={styles.cardTitle}>Ingresos</Text>
              <Text style={styles.cardNumber}>{reporte.Ingresos}</Text>
            </View>

            {/* Botón ver estadísticas */}
            <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("Estadisticas", { reporteID: "reporte_001" })}
            >
            <Text style={styles.buttonText}>Ver estadísticas</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f4f6f8" },
  scrollContainer: { alignItems: "center", paddingBottom: 50 },
  header: {
    width: "100%",
    height: 60,
    backgroundColor: "#7a1f2b",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10
  },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  searchContainer: {
    flexDirection: "row",
    width: "90%",
    marginTop: 10,
    marginBottom: 10
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 45,
    backgroundColor: "#fff"
  },
  searchButton: {
    marginLeft: 10,
    backgroundColor: "#7a1f2b",
    paddingHorizontal: 15,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center"
  },
  searchButtonText: { color: "#fff", fontWeight: "bold" },
  card: {
    width: "90%",
    height: 160,
    backgroundColor: "#fff",
    borderRadius: 20,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3
  },
  icon: { marginBottom: 15 },
  cardTitle: { fontSize: 18, fontWeight: "bold", color: "#333", marginBottom: 10 },
  cardNumber: { fontSize: 24, fontWeight: "bold", color: "#333" },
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
  loadingText: { textAlign: "center", marginTop: 20, fontSize: 16 }
});