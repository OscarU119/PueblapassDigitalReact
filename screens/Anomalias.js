import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity
} from "react-native";
import { db } from "../config/firebaseConfig";
import { collection, getDocs, query, where } from "firebase/firestore";

export default function MonitoreoAlertas({ navigation }) {
  const [alertas, setAlertas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchAlertas = async () => {
      try {
        const colRef = collection(db, "Alertas");
        const querySnapshot = await getDocs(colRef);
        const datos = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setAlertas(datos);
      } catch (error) {
        console.log("Error al obtener alertas:", error);
        alert("Error al cargar las alertas");
      } finally {
        setLoading(false);
      }
    };

    fetchAlertas();
  }, []);

  const alertasFiltradas = alertas.filter(alerta =>
    alerta.Tarjeta.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.loadingText}>Cargando alertas...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Monitoreo</Text>
        </View>

        {/* Buscador */}
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por ID de Tarjeta"
          value={search}
          onChangeText={setSearch}
        />

        {/* Listado de alertas */}
        {alertasFiltradas.length === 0 ? (
          <Text style={styles.noDataText}>No se encontraron alertas</Text>
        ) : (
          alertasFiltradas.map((alerta, index) => (
            <View key={alerta.id} style={styles.card}>
              <Text style={styles.label}>ID Tarjeta:</Text>
              <Text style={styles.value}>{alerta.Tarjeta}</Text>

              <Text style={styles.label}>Hora:</Text>
              <Text style={styles.value}>
                {alerta.Fecha.toDate
                  ? alerta.Fecha.toDate().toLocaleString()
                  : alerta.Fecha}
              </Text>

              <Text style={styles.label}>Estado:</Text>
              <Text
                style={[
                  styles.value,
                  { color: alerta.Estado === "Pendiente" ? "#dc2626" : "#16a34a" }
                ]}
              >
                {alerta.Estado}
              </Text>

              <Text style={styles.label}>Tipo:</Text>
              <Text style={styles.value}>{alerta.Tipo}</Text>
            </View>
          ))
        )}

        {/* Botón regresar */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Principal")}
        >
          <Text style={styles.buttonText}>Regresar</Text>
        </TouchableOpacity>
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
  searchInput: {
    width: "90%",
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginTop: 10,
    elevation: 2
  },
  card: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginTop: 20,
    elevation: 3
  },
  label: { fontSize: 16, fontWeight: "bold", marginTop: 10 },
  value: { fontSize: 16, marginTop: 2, color: "#333333" },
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
  loadingText: { textAlign: "center", marginTop: 50, fontSize: 16 },
  noDataText: { marginTop: 20, fontSize: 16, color: "#555" }
});