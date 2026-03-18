import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export default function Home() {

  const [temCadastro,setTemCadastro] = useState(false);

  useEffect(()=>{
    verificarCadastro();
  },[]);

  async function verificarCadastro(){

    const nome = await AsyncStorage.getItem("nome");

    if(nome){
      setTemCadastro(true);
    }

  }

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>Maconfal</Text>
      <Text style={styles.subtitulo}>Material de Construção</Text>

      {!temCadastro && (

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/perfil")}
        >
          <Text style={styles.botaoTexto}>Cadastrar Perfil</Text>
        </TouchableOpacity>

      )}

      {temCadastro && (

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/loja")}
        >
          <Text style={styles.botaoTexto}>Verificar Produtos</Text>
        </TouchableOpacity>

      )}

    </View>

  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#fff",
    padding:20
  },

  titulo:{
    fontSize:36,
    fontWeight:"bold",
    color:"#ff6600",
    marginBottom:10
  },

  subtitulo:{
    fontSize:16,
    marginBottom:40
  },

  botao:{
    backgroundColor:"#ff6600",
    padding:15,
    borderRadius:10,
    width:"80%",
    alignItems:"center"
  },

  botaoTexto:{
    color:"white",
    fontWeight:"bold",
    fontSize:16
  }

});