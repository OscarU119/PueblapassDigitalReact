import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from "react-native";
import { db } from "../config/firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
// 1. Importar los iconos
import { Ionicons } from "@expo/vector-icons"; 

export default function AlertasSistema({ navigation }) {
  const [alertas, setAlertas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchAlertas = async () => {
      try {
        const colRef = collection(db, "Alertas");
        const snapshot = await getDocs(colRef);
        const datos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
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

  const alertasFiltradas = alertas.filter(a =>
    a.Tarjeta?.toLowerCase().includes(search.toLowerCase())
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
          <Text style={styles.headerTitle}>Alertas del Sistema</Text>
        </View>

        {/* Buscador */}
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por Tarjeta"
          value={search}
          onChangeText={setSearch}
        />

        {/* Listado de alertas */}
        {alertasFiltradas.length === 0 ? (
          <Text style={styles.noDataText}>No se encontraron alertas</Text>
        ) : (
          alertasFiltradas.map((alerta) => (
            <View key={alerta.id} style={styles.card}>
              
              {/* 2. Cabecera de la tarjeta con Icono */}
              <View style={styles.cardHeader}>
                <View style={styles.warningIconContainer}>
                  <Ionicons name="warning" size={24} color="#7a1f2b" />
                </View>
                <View>
                  <Text style={styles.label}>Tipo de Alerta:</Text>
                  <Text style={styles.valuePrincipal}>{alerta.Tipo}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <Text style={styles.label}>Fecha y Hora:</Text>
              <Text style={styles.value}>
                {alerta.Fecha?.toDate
                  ? alerta.Fecha.toDate().toLocaleString()
                  : String(alerta.Fecha)}
              </Text>

              <Text style={styles.label}>ID Tarjeta:</Text>
              <Text style={styles.value}>{alerta.Tarjeta}</Text>

             <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Reportes")}
                >
             <Text style={styles.buttonText}>Revisar</Text>
            </TouchableOpacity>
            </View>
          ))
        )}

        {/* Botón regresar */}
        <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Principal")}
                >
             <Text style={styles.buttonText}>Inicio</Text>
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
    height: 70,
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
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    marginTop: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  card: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5
  },
  warningIconContainer: {
    backgroundColor: "#f8d7da",
    padding: 10,
    borderRadius: 50,
    marginRight: 15
  },
  divider: {
    height: 1,
    backgroundColor: "#eeeeee",
    marginVertical: 12
  },
  label: { fontSize: 13, fontWeight: "bold", color: "#888", textTransform: "uppercase" },
  value: { fontSize: 16, marginTop: 2, color: "#333333", marginBottom: 8 },
  valuePrincipal: { fontSize: 18, fontWeight: "bold", color: "#7a1f2b" },
  revisarButton: {
    backgroundColor: "#806866",
    paddingHorizontal: 20,
    height: 38,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
    alignSelf: "flex-end"
  },
  revisarText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  buttonBack: {
    backgroundColor: "#7a1f2b",
    width: "90%",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  loadingText: { textAlign: "center", marginTop: 50, fontSize: 16 },
  noDataText: { marginTop: 30, fontSize: 16, color: "#999" }
});