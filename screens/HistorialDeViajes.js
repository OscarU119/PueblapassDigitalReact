import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  FlatList, 
  TextInput, 
  ScrollView 
} from "react-native";
import { db } from "../config/firebaseConfig";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

export default function HistorialViajes({ navigation }) {
  const [transacciones, setTransacciones] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    fetchTransacciones();
  }, []);

  const fetchTransacciones = async () => {
    try {
      const q = query(collection(db, "Transacciones", ""), orderBy("Fecha", "desc"));
      const snapshot = await getDocs(q);
      const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTransacciones(lista);
    } catch (error) {
      console.log("Error al obtener transacciones:", error);
    }
  };

  // Filtrar por ID de tarjeta o fecha
  const transaccionesFiltradas = transacciones.filter(t => 
    t.Tarjeta?.toLowerCase().includes(busqueda.toLowerCase()) ||
    (t.Fecha?.toDate?.() && t.Fecha.toDate().toLocaleDateString().includes(busqueda))
  );

  const renderItem = ({ item }) => {
    const fecha = item.Fecha?.toDate?.()
      ? item.Fecha.toDate().toLocaleDateString()
      : item.Fecha;
    const hora = item.Fecha?.toDate?.()
      ? item.Fecha.toDate().toLocaleTimeString()
      : "";

    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.labelBold}>Fecha:</Text>
          <Text style={styles.label}>{fecha}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.labelBold}>Hora:</Text>
          <Text style={styles.label}>{hora}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.labelBold}>ID Tarjeta:</Text>
          <Text style={styles.label}>{item.Tarjeta}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.labelBold}>Descontado:</Text>
          <Text style={styles.label}>-${item.Monto?.toFixed(2) || "0.00"}</Text>
        </View>
        <TouchableOpacity 
          style={styles.buttonDetalle} 
          onPress={() => navigation.navigate("Detalle de transaccion", { id: item.id })}
        >
          <Text style={styles.buttonText}>Ver detalle</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ width: 28 }} />
        <Text style={styles.headerTitle}>Historial de Viajes</Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Buscador */}
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar por ID de tarjeta o fecha"
        value={busqueda}
        onChangeText={setBusqueda}
      />

      {/* Lista de transacciones */}
      <FlatList
        data={transaccionesFiltradas}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 80, alignItems: "center" }}
      />

      {/* Pie de página */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Puebla's Pass</Text>
      </View>
    </SafeAreaView>
  );
}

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
  searchInput: {
    backgroundColor: "#fff",
    width: "90%",
    alignSelf: "center",
    marginTop: 16,
    borderRadius: 15,
    height: 50,
    paddingHorizontal: 15,
    borderColor: "#cccccc",
    borderWidth: 1
  },
  card: {
    backgroundColor: "#fff",
    width: "100%",
    borderRadius: 20,
    marginTop: 20,
    padding: 15,
    elevation: 3
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8
  },
  labelBold: { fontSize: 16, fontWeight: "bold", color: "#333" },
  label: { fontSize: 16, color: "#333" },
  buttonDetalle: {
    backgroundColor: "#7a1f2b",
    borderRadius: 15,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10
  },
  buttonText: { color: "#fff", fontSize: 14, fontWeight: "bold" },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 50,
    backgroundColor: "#7a1f2b",
    justifyContent: "center",
    alignItems: "center"
  },
  footerText: { color: "#fff", fontSize: 14 }
});