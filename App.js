import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Dashboard from './screens/Dashboard';
import LoginAdmin from './screens/LoginAdmin';
import ValidarTarjeta from './screens/ValidarTarjeta';
import DatosTarjeta from './screens/DatosTarjeta';
import Saldo from  './screens/Saldo';
import ResultadoValidacion from './screens/ResultadoValidacion';
import RegistarTransaccionViaje from './screens/RegistrarTransaccionViaje';
import HistorialViajes from './screens/HistorialDeViajes';
import DetalleTransaccion from './screens/DetalleDeTransaccion';
import Reportes from './screens/Reportes';
import Estadisticas from './screens/Esstadisticas';
import Anomalias from './screens/Anomalias';
import Alertas from './screens/Alertas';
import Perfil from './screens/Perfil';
import Inicio from './screens/Inicio';


const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Inicio">
        <Drawer.Screen 
          name="Inicio de Sesion" 
          component={LoginAdmin} 
          options={{ 
            swipeEnabled: false,    
            headerShown: false      
          }} 
        />
        <Drawer.Screen name="Principal" component={Dashboard} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Validar Tarjeta" component={ValidarTarjeta} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Datos de la Tarjeta" component={DatosTarjeta} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Saldo" component={Saldo} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Resultado de Validacion" component={ResultadoValidacion} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Registrar Transaccion de Viaje" component={RegistarTransaccionViaje} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Historial de Viajes" component={HistorialViajes} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Detalle de transaccion" component={DetalleTransaccion} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Reportes" component={Reportes} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Estadisticas" component={Estadisticas} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Anomalias" component={Anomalias} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Alertas" component={Alertas} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Perfil" component={Perfil} options={{ swipeEnabled:false }} />
        <Drawer.Screen name="Inicio" component={Inicio} options={{ swipeEnabled:false }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
