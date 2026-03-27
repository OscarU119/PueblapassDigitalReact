import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Dimensions
} from "react-native";
import { db } from "../config/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { BarChart } from "react-native-chart-kit";

export default function Estadisticas({ route, navigation }) {
  const { reporteID } = route.params || {};
  const [reporte, setReporte] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!reporteID) return;

    const fetchReporte = async () => {
      try {
        const docRef = doc(db, "Reportes", reporteID);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setReporte(docSnap.data());
        } else {
          alert("Reporte no encontrado");
        }
      } catch (error) {
        console.log("Error al obtener reporte:", error);
        alert("Error al cargar el reporte");
      } finally {
        setLoading(false);
      }
    };

    fetchReporte();
  }, [reporteID]);

  const screenWidth = Dimensions.get("window").width - 40;

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.loadingText}>Cargando estadísticas...</Text>
      </SafeAreaView>
    );
  }

  if (!reporte) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.loadingText}>No se encontró el reporte</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Estadísticas</Text>
        </View>

        {/* Gráfico de Total de Viajes */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Total de Viajes</Text>
          <BarChart
            data={{
              labels: ["Total Viajes"],
              datasets: [{ data: [reporte.TotalViajes || 0] }]
            }}
            width={screenWidth}
            height={180}
            fromZero
            chartConfig={{
              backgroundColor: "#ffffff",
              backgroundGradientFrom: "#ffffff",
              backgroundGradientTo: "#ffffff",
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(0, 123, 255, ${opacity})`, // color azul
              labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
              style: { borderRadius: 16 },
            }}
            style={{ borderRadius: 16, marginVertical: 10 }}
          />
        </View>

        {/* Gráfico de Ingresos */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Ingresos</Text>
          <BarChart
            data={{
              labels: ["Ingresos"],
              datasets: [{ data: [reporte.Ingresos || 0] }]
            }}
            width={screenWidth}
            height={180}
            fromZero
            chartConfig={{
              backgroundColor: "#ffffff",
              backgroundGradientFrom: "#ffffff",
              backgroundGradientTo: "#ffffff",
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(40, 167, 69, ${opacity})`, // color verde
              labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
              style: { borderRadius: 16 },
            }}
            style={{ borderRadius: 16, marginVertical: 10 }}
          />
        </View>

        {/* Botón regresar */}
        <TouchableOpacity
                  style={styles.button}
                  onPress={() => navigation.navigate("Principal")}
                  >
                  <Text style={styles.buttonText}>Regresar al inicio</Text>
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
  chartCard: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginTop: 20,
    elevation: 3,
    alignItems: "center"
  },
  chartTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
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
  loadingText: { textAlign: "center", marginTop: 50, fontSize: 16 }
});