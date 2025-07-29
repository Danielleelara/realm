import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { styles } from "./CommonStyles";
import GestorDados from "./dados/GestorDados";
import Produto from "./dados/Produto";

export default function ProdutoForm({ navigation }) {
  const gestor = new GestorDados();
  const [codigo, setCodigo] = useState("");
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  
  const salvar = () => {
    const prodAux = new Produto(parseInt(codigo), nome, parseInt(quantidade));
    gestor.adicionar(prodAux).then(navigation.navigate("ListaProd"));
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholder="Codigo"
        keyboardType={"numeric"}
        value={codigo}
        onChangeText={text => setCodigo(text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={text => setNome(text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Quantidade"
        keyboardType={"numeric"}
        value={quantidade}
        onChangeText={text => setQuantidade(text)}
      />
      <TouchableOpacity style={styles.button} onPress={salvar}>
        <Text style={styles.buttonTextBig}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}
