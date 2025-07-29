import { NavigationIndependentTree } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import ProdutoForm from './ProdutoForm';
import ProdutoLista from './ProdutoLista';

 const Stack = createStackNavigator();

 export default function App() {
     return (
     <NavigationIndependentTree>
         <Stack.Navigator initialRouteName='ListaProd'>
         <Stack.Screen name='ListaProd'
             options={{title: 'Listagem de Produtos'}}
             component={ProdutoLista} />
         <Stack.Screen name='NovoProd'
             options={{title: 'Novo Produto'}}
             component={ProdutoForm} />
         </Stack.Navigator>
     </NavigationIndependentTree>
     );
 }