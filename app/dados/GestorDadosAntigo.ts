import AsyncStorage from '@react-native-async-storage/async-storage';
import Produto from './Produto';

 const salvarProduto = async (key: string, value: any) => {
   try {
     const jsonValue = JSON.stringify(value);
     await AsyncStorage.setItem(key, jsonValue);
   } catch {}
 }
 const removerProduto = async (key: string) => {
   try {
     await AsyncStorage.removeItem(key);
   } catch {}
 }
 const obterProdutosJSON = async () => {
   try {
     let keys: any = []
     keys = await AsyncStorage.getAllKeys();
     return await AsyncStorage.multiGet(keys);
   } catch { return []; }
 }
 const obterProdutos = async () => {
   try {
     let objetos: Produto[] = [];
     let objJSON = await obterProdutosJSON();
    
     if(objJSON!=null && objJSON.length>0)
       objJSON.forEach(element => {
         let produto: Produto = JSON.parse(element[1] as string);
         objetos.push(produto);
       });
     return objetos;
   } catch { return []; }
 }

 class GestorDados{
   public async remover(chave: number){
     removerProduto(chave.toString());
   }
   public async adicionar(produto: Produto){
     salvarProduto(produto.codigo.toString(),produto);
   }
   public async obterTodos(): Promise<Produto[]>{
     let lista: Produto[] = await obterProdutos();
     return lista;
   }
 }

 export default GestorDados;
