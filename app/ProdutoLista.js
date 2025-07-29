import { useIsFocused } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './CommonStyles';
import GestorDados from './dados/GestorDados';
import ProdutoItem from './ProdutoItem';

 export default function ProdutoLista( { navigation } ) {

 const [produtos, setProdutos] = useState([]);

 const isFocused = useIsFocused();

 useEffect(() => {
     const gestor = new GestorDados();
     gestor.obterTodos().then(objs => setProdutos(objs));
 }, [isFocused]);

 const myKeyExtractor = item => {
     return item.codigo.toString();
 };

 function excluirProduto(codigo){
     const gestor = new GestorDados();
     gestor.remover(codigo).then(
     gestor.obterTodos().then(objs => setProdutos(objs))
     );
 }

 return (
     <View style={styles.container}>
     <TouchableOpacity style={styles.button}
         onPress={()=>navigation.navigate('NovoProd')}>
         <Text style={styles.buttonTextBig}>Novo Produto</Text>
     </TouchableOpacity>
     <FlatList style={styles.scrollContainer} data={produtos}
         contentContainerStyle={styles.itemsContainer}
         keyExtractor={myKeyExtractor}
         renderItem={ ({item}) =>
         <ProdutoItem
         onDelete={()=>excluirProduto(item.codigo)}
         produto={item} />
         }
     />
     </View>
 );
 }