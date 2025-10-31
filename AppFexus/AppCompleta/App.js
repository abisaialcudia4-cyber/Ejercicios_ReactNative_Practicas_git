import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

// Importa tus pantallas
import Prom4Calif from './Prom4Calif';
import Hipotenusa from './Hipotenusa';
import CalcularRadio from './CalcularRadio';
import AreaTriangulo from './AreaTriangulo';
import PerimetroCuadrado from './PerimetroCuadrado';
import PerimetroRectangulo from './PerimetroRectangulo';
import PerimetroyArea from './PerimetroyArea';
import MinutosVividos from './MinutosVividos';
import KGaLB from './KGaLB';
import OperacionBasica from './OperacionBasica';
import SalarioObrero from './SalarioObrero';
import CMaPULG from './CMaPULG';
import CI1y2 from './CI1y2';
import CI3y4 from './CI3y4';
import CI5y6 from './CI5y6';
import CI7y8 from './CI7y8';
import CI9y10 from './CI9y10';
import CO1y2 from './CO1y2';
import CO3y4 from './CO3y4';
import CO5y6 from './CO5y6';
import CO7y8 from './CO7y8';
import CO9y10 from './CO9y10';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Prom4Calif"
        screenOptions={{
          headerStyle: { backgroundColor: '#1976D2' },
          headerTintColor: '#fff',
          drawerActiveTintColor: '#1976D2',
          drawerLabelStyle: { fontSize: 16 },
        }}
      >
        <Drawer.Screen name="Prom4Calif" component={Prom4Calif} />
        <Drawer.Screen name="Hipotenusa" component={Hipotenusa} />
        <Drawer.Screen name="Radio" component={CalcularRadio} />
        <Drawer.Screen name="Área Triángulo" component={AreaTriangulo} />
        <Drawer.Screen name="Perímetro Cuadrado" component={PerimetroCuadrado} />
        <Drawer.Screen name="Perímetro Rectángulo" component={PerimetroRectangulo} />
        <Drawer.Screen name="Área y Perímetro" component={PerimetroyArea} />
        <Drawer.Screen name="Minutos Vividos" component={MinutosVividos} />
        <Drawer.Screen name="Kg a Libras" component={KGaLB} />
        <Drawer.Screen name="Operaciones Básicas" component={OperacionBasica} />
        <Drawer.Screen name="Salario Obrero" component={SalarioObrero} />
        <Drawer.Screen name="Cm a Pulgadas" component={CMaPULG} />
        <Drawer.Screen name="Condicionales 1-2" component={CI1y2} />
        <Drawer.Screen name="Condicionales 3-4" component={CI3y4} />
        <Drawer.Screen name="Condicionales 5-6" component={CI5y6} />
        <Drawer.Screen name="Condicionales 7-8" component={CI7y8} />
        <Drawer.Screen name="Condicionales 9-10" component={CI9y10} />
        <Drawer.Screen name="Control 1-2" component={CO1y2} />
        <Drawer.Screen name="Control 3-4" component={CO3y4} />
        <Drawer.Screen name="Control 5-6" component={CO5y6} />
        <Drawer.Screen name="Control 7-8" component={CO7y8} />
        <Drawer.Screen name="Control 9-10" component={CO9y10} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
