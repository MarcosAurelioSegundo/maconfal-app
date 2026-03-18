import { useContext, useState } from "react";
import { FlatList, Linking, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CarrinhoContext } from "../context/CarrinhoContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Carrinho(){

  const { carrinho, removerItem } = useContext(CarrinhoContext);

  const [dias, setDias] = useState({});

  function aumentarDias(id){
    setDias({
      ...dias,
      [id]: (dias[id] || 1) + 1
    });
  }

  function diminuirDias(id){
    if((dias[id] || 1) > 1){
      setDias({
        ...dias,
        [id]: (dias[id] || 1) - 1
      });
    }
  }

  function calcularTotal(preco, id){
    const valor = Number(preco.replace(/[^0-9]/g,""));
    const quantidade = dias[id] || 1;
    return valor * quantidade;
  }

  function calcularTotalCarrinho(){

    let total = 0;

    carrinho.forEach((item)=>{
      const valor = Number(item.preco.replace(/[^0-9]/g,""));
      const quantidadeDias = dias[item.id] || 1;

      total += valor * quantidadeDias;
    });

    return total;
  }

  async function finalizarReserva(){

  const cliente = await pegarDadosCliente();

  const telefone = "5583999209696";

  let mensagem = "Olá, gostaria de reservar:\n\n";

  mensagem += `\nCliente: ${cliente.nome}`;
  mensagem += `\nTelefone: ${cliente.telefone}`;
  mensagem += `\nCidade: ${cliente.cidade}\n\n`;

  carrinho.forEach((item)=>{

    const quantidadeDias = dias[item.id] || 1;

    const valor = Number(item.preco.replace(/[^0-9]/g,""));
    const total = valor * quantidadeDias;

    mensagem += `${item.nome}\n`;
    mensagem += `${quantidadeDias} dias\n`;
    mensagem += `Total: R$${total}\n\n`;

  });

  mensagem += `Total geral: R$${calcularTotalCarrinho()}`;

  const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

  Linking.openURL(url);


  
  }

   return(

    <View style={styles.container}>

      <Text style={styles.titulo}>Meu Carrinho</Text>

      <FlatList
        data={carrinho}
        keyExtractor={(item,index)=> index.toString()}
        renderItem={({item,index})=>{

          const quantidadeDias = dias[item.id] || 1;

          return(

            <View style={styles.card}>

              <Text style={styles.nome}>{item.nome}</Text>
              <Text>{item.preco}</Text>

              <View style={styles.diasContainer}>

                <TouchableOpacity
                  style={styles.botaoDias}
                  onPress={()=> diminuirDias(item.id)}
                >
                  <Text>-</Text>
                </TouchableOpacity>

                <Text style={styles.diasTexto}>
                  {quantidadeDias} {item.tipo === "aluguel" ? "dias" : "unidade"}
                </Text>

                <TouchableOpacity
                  style={styles.botaoDias}
                  onPress={()=> aumentarDias(item.id)}
                >
                  <Text>+</Text>
                </TouchableOpacity>

              </View>

              <Text style={styles.total}>
                Total: R$ {calcularTotal(item.preco,item.id)}
              </Text>
              <TouchableOpacity
                style={styles.botaoRemover}
                onPress={()=> removerItem(index)}
              >
                <Text style={styles.textoRemover}>
                  Remover
                </Text>
              </TouchableOpacity>

            </View>

          )

        }}
      />

      <View style={styles.totalContainer}>

        <Text style={styles.totalTexto}>
          Total do Carrinho
        </Text>

        <Text style={styles.totalValor}>
          R$ {calcularTotalCarrinho()}
        </Text>

      </View>

      <TouchableOpacity
  style={styles.botaoFinalizar}
  onPress={finalizarReserva}
>
  <Text style={styles.textoFinalizar}>
    Finalizar Reserva
  </Text>
</TouchableOpacity>
      

    </View>

  )

}

async function pegarDadosCliente(){

  const nome = await AsyncStorage.getItem("nome");
  const telefone = await AsyncStorage.getItem("telefone");
  const cidade = await AsyncStorage.getItem("cidade");

  return { nome, telefone, cidade };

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

  card:{
    backgroundColor:"#fff3e0",
    padding:15,
    borderRadius:10,
    marginBottom:15
  },

  nome:{
    fontSize:18,
    fontWeight:"bold"
  },

  diasContainer:{
    flexDirection:"row",
    alignItems:"center",
    marginTop:10
  },

  botaoDias:{
    backgroundColor:"#ff6600",
    padding:15,
    borderRadius:5
  },

  diasTexto:{
    marginHorizontal:15,
    fontWeight:"bold"
  },

  total:{
    marginTop:10,
    fontWeight:"bold",
    color:"#b30000"
  },
  botaoRemover:{
    marginTop:8,
    backgroundColor:"#b30000",
    padding:10,
    borderRadius:8,
    alignItems:"center"
  },

  textoRemover:{
    color:"white",
    fontWeight:"bold"
  },

  totalContainer:{
    marginTop:20,
    padding:15,
    backgroundColor:"#ffe0b2",
    borderRadius:10
  },

  totalTexto:{
    fontSize:18,
    fontWeight:"bold"
  },

  totalValor:{
    fontSize:22,
    fontWeight:"bold",
    color:"#b30000"
  },

  botaoFinalizar:{
  marginTop:15,
  backgroundColor:"#ff6600",
  padding:15,
  borderRadius:10,
  alignItems:"center"
},

textoFinalizar:{
  color:"white",
  fontWeight:"bold",
  fontSize:18
}

});