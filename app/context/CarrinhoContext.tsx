import { createContext, useState } from "react";

export const CarrinhoContext = createContext({});

export function CarrinhoProvider({ children }) {

  const [carrinho, setCarrinho] = useState([]);

  function adicionarItem(produto) {
    setCarrinho([...carrinho, produto]);
  }

  function removerItem(index) {
    const novoCarrinho = [...carrinho];
    novoCarrinho.splice(index, 1);
    setCarrinho(novoCarrinho);
  }

  return (
    <CarrinhoContext.Provider
      value={{
        carrinho,
        adicionarItem,
        removerItem
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}