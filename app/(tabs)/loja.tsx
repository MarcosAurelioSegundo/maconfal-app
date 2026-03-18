import { router } from "expo-router";
import { useContext } from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CarrinhoContext } from "../context/CarrinhoContext";
import { TextInput } from "react-native";
import { useState } from "react";

const alugueis = [
  {
    id: "1",
    nome: "Furadeira Bosch",
    preco: "R$ 45 / diária",
    tipo: "aluguel",
    imagem: "https://images.cws.digital/produtos/gg/89/95/furadeira-14-m6501b-220v-makita-10279589-1717482657402.jpg"
  },
  {
    id: "2",
    nome: "Betoneira",
    preco: "R$ 80 / diária",
    tipo: "aluguel",
    imagem: "https://casadopicapau.vtexassets.com/arquivos/ids/164635/40104201.png?v=638248684185000000"
  },
  {
    id: "3",
    nome: "Andaime 2 UND",
    preco: "R$ 2 / diária",
    tipo: "aluguel",
    imagem: "https://d1p6nzzdute2g.cloudfront.net/lojas/loja-198/5cfdb5d4-686e-4892-9e84-86611eeb5120"
  },
  {
    id: "4",
    nome: "Martelete",
    preco: "R$ 60 / diária",
    tipo: "aluguel",
    imagem: "https://antferramentas.vtexassets.com/arquivos/ids/171542/Martelete-Perfurador-Rompedor-1500W-Bosch-GBH-8-45-DV-ANT-Ferramentas.jpg?v=637384677886330000"
  },
  {
    id: "5",
    nome: "Escoras",
    preco: "R$ 45 / diária",
    tipo:"aluguel",
    imagem: "https://lokan.com.br/wp-content/uploads/2014/10/escora-metalica-locacao-lokan-bauru.jpg"
  },
  {
    id: "6",
    nome: "Vibrador de Concreto",
    preco: "R$ 80 / diária",
    tipo:"aluguel",
    imagem:"https://casadoconstrutor.com.br/sites/default/files/inline-images/vibrador-de-concreto-alugar-casa-do-construtor.jpg"
  }
];
const produtos = [
  {
    id: "101",
    nome: "Cimento Zebu",
    preco: "R$ 42",
    tipo: "produto",
    imagem: "https://images.tcdn.com.br/img/img_prod/585702/kit_brocas_para_concreto_5_pecas_mtx_7227_1_20201204162117.jpg"
  },
  {
    id: "102",
    nome: "Cimento Montes Claro",
    preco: "R$ 42",
    tipo: "produto",
    imagem: "https://cdn.awsli.com.br/600x700/1616/1616524/produto/154610893/2f2f0d6c63.jpg"
  },
  {
    id: "103",
    nome: "Ferro Verg. 5/16",
    preco: "R$ 350",
    tipo: "produto",
    imagem: "https://cdn.awsli.com.br/600x700/1616/1616524/produto/154610893/2f2f0d6c63.jpg"
  },
  {
    id: "104",
    nome: "Cal MegaÓ",
    preco: "R$ 35",
    tipo: "produto",
    imagem: "https://cdn.awsli.com.br/600x700/1616/1616524/produto/154610893/2f2f0d6c63.jpg"
  },
  {
    id: "105",
    nome: "Portas Madeira Semioca(60,70,80)",
    preco: "R$ 150",
    tipo: "produto",
    imagem: "https://cdn.awsli.com.br/600x700/1616/1616524/produto/154610893/2f2f0d6c63.jpg"
  },
  {
    id: "106",
    nome: "Botina de Couro",
    preco: "R$ 350",
    tipo: "produto",
    imagem: "https://cdn.awsli.com.br/600x700/1616/1616524/produto/154610893/2f2f0d6c63.jpg"
  },
  {
    id: "107",
    nome: "Máscara Balaclava",
    preco: "R$ 350",
    tipo: "produto",
    imagem: "https://cdn.awsli.com.br/600x700/1616/1616524/produto/154610893/2f2f0d6c63.jpg"
  },
  {
    id: "Tubo Esgoto",
    nome: "Parafusadeira",
    preco: "R$ 350",
    tipo: "produto",
    imagem: "https://cdn.awsli.com.br/600x700/1616/1616524/produto/154610893/2f2f0d6c63.jpg"
  },
  {
    id: "109",
    nome: "Parafusadeira",
    preco: "R$ 350",
    tipo: "produto",
    imagem: "https://cdn.awsli.com.br/600x700/1616/1616524/produto/154610893/2f2f0d6c63.jpg"
  },
  {
    id: "110",
    nome: "Tomada Pluzie",
    preco: "R$ 350",
    tipo: "produto",
    imagem: "https://cdn.awsli.com.br/600x700/1616/1616524/produto/154610893/2f2f0d6c63.jpg"
  },

];

export default function Loja() {

  const { adicionarItem, carrinho } = useContext(CarrinhoContext);

  const [busca,setBusca] = useState("");

  const itens = [...alugueis, ...produtos];

  const itensFiltrados = itens.filter((item)=>
    item.nome.toLowerCase().includes(busca.toLowerCase())
);

  function renderItem({ item }) {
     return (
      
      <View style={styles.card}>

        <Image
          source={{ uri: item.imagem }}
          style={styles.imagem}
        />

        <Text style={styles.tipo}>
          {item.tipo === "aluguel" ? "Aluguel" : "Produto"}</Text>

        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.preco}>{item.preco}</Text>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => {
            adicionarItem(item);
            router.push("/carrinho");
          }}
        >
          <Text style={styles.botaoTexto}>Adicionar ao Carrinho</Text>
        </TouchableOpacity>

      </View>
    );
  }
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Produtos e Aluguéis</Text>

      <TextInput
  placeholder="Buscar ferramenta..."
  style={styles.pesquisa}
  value={busca}
  onChangeText={setBusca}
/>

      <FlatList
        data={itensFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#ff6600"
  },

  card: {
    flex: 1,
    backgroundColor: "#fff3e0",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15
  },

  imagem: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    marginBottom: 10
  },

  nome: {
    fontSize: 16,
    fontWeight: "bold"
  },

  preco: {
    color: "#b30000",
    fontWeight: "bold"
  },
  botao: {
    marginTop: 10,
    backgroundColor: "#ff6600",
    padding: 10,
    borderRadius: 8,
    alignItems: "center"
  },
  botaoTexto: {
    color: "white",
    fontWeight: "bold"
  },
  tipo: {
    backgroundColor: "#ff6600",
    color: "white",
    padding: 4,
    borderRadius: 5,
    alignSelf: "flex-start",
    marginBottom: 5,
    fontSize: 12
  }

});