import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Perfil(){

  const [nome,setNome] = useState("");
  const [telefone,setTelefone] = useState("");
  const [cidade,setCidade] = useState("");

  // carregar dados salvos
  useEffect(()=>{
    carregarPerfil();
  },[]);

  async function carregarPerfil(){
    try{

      const nomeSalvo = await AsyncStorage.getItem("nome");
      const telefoneSalvo = await AsyncStorage.getItem("telefone");
      const cidadeSalva = await AsyncStorage.getItem("cidade");

      if(nomeSalvo) setNome(nomeSalvo);
      if(telefoneSalvo) setTelefone(telefoneSalvo);
      if(cidadeSalva) setCidade(cidadeSalva);

    }catch(error){
      console.log(error);
    }
  }

  async function salvarCadastro(){

    try{

      await AsyncStorage.setItem("nome", nome);
      await AsyncStorage.setItem("telefone", telefone);
      await AsyncStorage.setItem("cidade", cidade);

      Alert.alert("Sucesso","Cadastro salvo!");

    }catch(error){
      console.log(error);
    }

  }

  return(

    <View style={styles.container}>

      <Text style={styles.titulo}>Meu Perfil</Text>

      <TextInput
        placeholder="Seu nome"
        placeholderTextColor="#ff6600"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        placeholder="Telefone"
        placeholderTextColor="#ff6600"
        style={styles.input}
        value={telefone}
        onChangeText={setTelefone}
      />

      <TextInput
        placeholder="Endereço Completo"
        placeholderTextColor="#ff6600"
        style={styles.input}
        value={cidade}
        onChangeText={setCidade}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={salvarCadastro}
      >
        <Text style={styles.botaoTexto}>Salvar Cadastro</Text>
      </TouchableOpacity>
      

    </View>

  )
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    backgroundColor:"#fff"
  },

  titulo:{
    fontSize:26,
    fontWeight:"bold",
    marginBottom:20,
    color:"#ff6600"
  },

  input:{
    borderWidth:1,
    borderColor:"#ccc",
    padding:12,
    borderRadius:8,
    marginBottom:15
  },

  botao:{
    backgroundColor:"#ff6600",
    padding:15,
    borderRadius:8,
    alignItems:"center"
  },

  botaoTexto:{
    color:"white",
    fontWeight:"bold"
  }

})