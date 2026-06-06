import { useEffect, useState } from "react";

import {
  listarProdutos,
  criarProduto,
  atualizarProduto,
  excluirProduto,
} from "../services/produtoService";

export default function useProdutos() {
  const [produtos, setProdutos] = useState([]);

  const carregarProdutos = async () => {
    try {
      const response = await listarProdutos();

      setProdutos(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    let ativo = true;

    const buscar = async () => {
      try {
        const response = await listarProdutos();
        if (ativo) {
          setProdutos(response.data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    buscar();
    return () => {
      ativo = false;
    }; 
  }, []);

  const salvarProduto = async (dados) => {
    try {
      await criarProduto(dados);

      await carregarProdutos();
    } catch (error) {
      console.error(error);
    }
  };

  const editarProduto = async (id, dados) => {
    try {
      await atualizarProduto(id, dados);

      await carregarProdutos();
    } catch (error) {
      console.error(error);
    }
  };

  const removerProduto = async (id) => {
    try {
      await excluirProduto(id);

      await carregarProdutos();
    } catch (error) {
      console.error(error);
    }
  };

  return {
    produtos,
    carregarProdutos,
    salvarProduto,
    editarProduto,
    removerProduto,
  };
}
