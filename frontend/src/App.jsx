import { useState } from "react";

import EstoqueGrid from "./components/EstoqueGrid";

import FornecedoresGrid from "./components/FornecedoresGrid";

import MenuAbas from "./components/MenuAbas";

import Dashboard from "./components/Dashboard";

import ProdutoForm from "./components/ProdutoForm";

import FornecedorForm from "./components/FornecedorForm";

import ProdutosGrid from "./components/ProdutosGrid";

import { Typography, Paper, TextField, InputAdornment } from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import StorefrontIcon from "@mui/icons-material/Storefront";

import EditarProdutoDialog from "./components/EditarProdutoDialog";

import SucessoModal from "./components/SucessoModal";

import EditarFornecedorDialog from "./components/EditarFornecedorDialog";

import ErroModal from "./components/ErroModal";

import useProdutos from "./hooks/useProdutos";

import useFornecedores from "./hooks/useFornecedores";

import ConfirmacaoModal from "./components/ConfirmacaoModal";

import "./App.css";

function App() {
  const [form, setForm] = useState({
    produto: "",
    tamanho_idade: "",
    quantidade: "",
    preco_compra: "",
    preco_venda: "",
  });

  const [formFornecedor, setFormFornecedor] = useState({
    nome: "",
    telefone: "",
    contato: "",
    instagram: "",
    quemcomprou: "",
  });

  const { produtos, salvarProduto, editarProduto, removerProduto } =
    useProdutos();

  const {
    fornecedores,
    salvarFornecedor: salvarFornecedorHook,
    editarFornecedor,
    removerFornecedor,
  } = useFornecedores();

  const [openConfirmacao, setOpenConfirmacao] = useState(false);

  const [fornecedorExcluir, setFornecedorExcluir] = useState(null);

  const [produtoExcluir, setProdutoExcluir] = useState(null);

  const [openConfirmacaoProduto, setOpenConfirmacaoProduto] = useState(false);

  const [openFornecedorDialog, setOpenFornecedorDialog] = useState(false);

  const [fornecedorSelecionado, setFornecedorSelecionado] = useState(null);

  const [busca, setBusca] = useState("");

  const [aba, setAba] = useState("produtos");

  const [openDialog, setOpenDialog] = useState(false);

  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  const [openSucesso, setOpenSucesso] = useState(false);

  const [mensagemSucesso, setMensagemSucesso] = useState("");

  const [openErro, setOpenErro] = useState(false);

  const [mensagemErro, setMensagemErro] = useState("");

  const abrirEdicaoFornecedor = (fornecedor) => {
    setFornecedorSelecionado(fornecedor);
    setOpenFornecedorDialog(true);
  };

  const salvarEdicaoFornecedor = async () => {
    if (!fornecedorSelecionado?.id) return;

    try {
      await editarFornecedor(fornecedorSelecionado.id, fornecedorSelecionado);

      setOpenFornecedorDialog(false);

      setMensagemSucesso("Fornecedor atualizado com sucesso!");
      setOpenSucesso(true);

      setTimeout(() => {
        setOpenSucesso(false);
      }, 2000);
    } catch (error) {
      console.error(error);

      setMensagemErro(
        error.response?.data?.message || "Erro ao Editar fornecedor.",
      );

      setOpenErro(true);

      setTimeout(() => {
        setOpenErro(false);
      }, 3000);
    }
  };

  const excluirFornecedor = (id) => {
    setFornecedorExcluir(id);
    setOpenConfirmacao(true);
  };

  const confirmarExclusaoFornecedor = async () => {
    try {
      await removerFornecedor(fornecedorExcluir);

      setMensagemSucesso("Fornecedor removido com sucesso!");
      setOpenSucesso(true);

      setOpenConfirmacao(false);
      setFornecedorExcluir(null);

      setTimeout(() => {
        setOpenSucesso(false);
      }, 2000);
    } catch (error) {
      console.error(error);
      setMensagemErro(
        error.response?.data?.message || "Erro ao excluir fornecedor.",
      );

      setOpenErro(true);
    }
  };

  const confirmarExclusaoProduto = async () => {
    try {
      await removerProduto(produtoExcluir);

      setMensagemSucesso("Produto removido com sucesso!");
      setOpenSucesso(true);

      setOpenConfirmacaoProduto(false);
      setProdutoExcluir(null);

      setTimeout(() => {
        setOpenSucesso(false);
      }, 2000);
    } catch (error) {
      console.error(error);

      setMensagemErro(
        error.response?.data?.message || "Erro ao excluir produto.",
      );

      setOpenErro(true);
    }
  };

  const produtosFiltrados = produtos.filter((item) =>
    (item.produto || "").toLowerCase().includes(busca.toLowerCase()),
  );

  const fornecedoresFiltrados = fornecedores.filter((item) =>
    (item.nome || "").toLowerCase().includes(busca.toLowerCase()),
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleFornecedorChange = (e) => {
    setFormFornecedor({
      ...formFornecedor,
      [e.target.name]: e.target.value,
    });
  };

  const salvar = async () => {
    try {
      if (
        !form.produto ||
        !form.quantidade ||
        !form.preco_compra ||
        !form.preco_venda
      ) {
        setMensagemErro("Preencha todos os campos obrigatórios.");

        setOpenErro(true);

        setTimeout(() => {
          setOpenErro(false);
        }, 3000);

        return;
      }
      await salvarProduto(form);

      setForm({
        produto: "",
        tamanho_idade: "",
        quantidade: "",
        preco_compra: "",
        preco_venda: "",
      });

      setMensagemSucesso("Produto cadastrado com sucesso!");

      setOpenSucesso(true);

      setTimeout(() => {
        setOpenSucesso(false);
      }, 2000);
    } catch (error) {
      console.error(error);

      setMensagemErro(
        error.response?.data?.message || "Não foi possível salvar o produto.",
      );

      setOpenErro(true);

      setTimeout(() => {
        setOpenErro(false);
      }, 3000);
    }
  };

  const salvarFornecedor = async () => {
    try {
      if (
        !formFornecedor.nome ||
        !formFornecedor.telefone ||
        !formFornecedor.contato ||
        !formFornecedor.instagram ||
        !formFornecedor.quemcomprou
      ) {
        setMensagemErro("Preencha todos os campos do fornecedor.");

        setOpenErro(true);

        setTimeout(() => {
          setOpenErro(false);
        }, 3000);

        return;
      }

      await salvarFornecedorHook(formFornecedor);

      setFormFornecedor({
        nome: "",
        telefone: "",
        contato: "",
        instagram: "",
        quemcomprou: "",
      });

      setMensagemSucesso("Fornecedor cadastrado com sucesso!");

      setOpenSucesso(true);

      setTimeout(() => {
        setOpenSucesso(false);
      }, 2000);
    } catch (error) {
      console.error(error);

      setMensagemErro(
        error.response?.data?.message ||
          "Não foi possível salvar o fornecedor.",
      );

      setOpenErro(true);

      setTimeout(() => {
        setOpenErro(false);
      }, 3000);
    }
  };

  const abrirEdicao = (produto) => {
    setProdutoSelecionado(produto);

    setOpenDialog(true);
  };

  const salvarEdicao = async () => {
    if (!produtoSelecionado?.id) return;

    try {
      await editarProduto(produtoSelecionado.id, produtoSelecionado);

      setOpenDialog(false);
    } catch (error) {
      console.error(error);

      setMensagemErro(
        error.response?.data?.message || "Não foi possível salvar o produto.",
      );

      setOpenErro(true);

      setTimeout(() => {
        setOpenErro(false);
      }, 3000);
    }
  };

  const excluir = (id) => {
    setProdutoExcluir(id);
    setOpenConfirmacaoProduto(true);
  };

  const lucroUnitario =
    Number(form.preco_venda || 0) - Number(form.preco_compra || 0);

  const totalEstimado =
    Number(form.preco_venda || 0) * Number(form.quantidade || 0);

  const valorEstoque = produtos.reduce(
    (total, item) => total + Number(item.preco_venda) * Number(item.quantidade),
    0,
  );

  const lucroTotal = produtos.reduce(
    (total, item) =>
      total +
      (Number(item.preco_venda) - Number(item.preco_compra)) *
        Number(item.quantidade),
    0,
  );

  return (
    <div className="app-container">
      {/* CABEÇALHO */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        <StorefrontIcon
          sx={{
            fontSize: 100,
            color: "#1976d2",
          }}
        />

        <Typography variant="h3" fontWeight="bold">
          Controle de Estoque
        </Typography>

        <Typography color="text.secondary">
          Gestão inteligente para loja
        </Typography>
      </div>

      {/* DASHBOARD */}
      <Dashboard
        produtos={produtos}
        fornecedores={fornecedores}
        valorEstoque={valorEstoque}
        lucroTotal={lucroTotal}
      />

      {/* MENU */}
      <MenuAbas aba={aba} setAba={setAba} />

      {/* BUSCA */}
      <TextField
        className="campo-busca"
        fullWidth
        placeholder="Pesquisar..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      {/* PRODUTOS */}
      {aba === "produtos" && (
        <>
          <ProdutoForm
            form={form}
            handleChange={handleChange}
            salvar={salvar}
            lucroUnitario={lucroUnitario}
            totalEstimado={totalEstimado}
          />

          <Paper
            elevation={4}
            sx={{
              p: 2,
              borderRadius: 4,
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <Typography variant="h5" sx={{ mb: 2 }}>
              📦 Produtos
            </Typography>

            <ProdutosGrid
              produtos={produtosFiltrados}
              abrirEdicao={abrirEdicao}
              excluir={excluir}
            />
          </Paper>
        </>
      )}

      {/* FORNECEDORES */}
      {aba === "fornecedores" && (
        <>
          <FornecedorForm
            formFornecedor={formFornecedor}
            handleFornecedorChange={handleFornecedorChange}
            salvarFornecedor={salvarFornecedor}
          />

          <Paper
            elevation={4}
            sx={{
              p: 2,
              borderRadius: 4,
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <Typography variant="h5" sx={{ mb: 2 }}>
              🏭 Fornecedores
            </Typography>

            <FornecedoresGrid
              fornecedores={fornecedoresFiltrados}
              abrirEdicaoFornecedor={abrirEdicaoFornecedor}
              excluirFornecedor={excluirFornecedor}
            />
          </Paper>
        </>
      )}

      {/* ESTOQUE */}
      {aba === "estoque" && (
        <Paper
          elevation={4}
          sx={{
            p: 2,
            borderRadius: 4,
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <Typography variant="h5" sx={{ mb: 2 }}>
            📦 Estoque Atual
          </Typography>

          <EstoqueGrid produtos={produtosFiltrados} />
        </Paper>
      )}

      {/* MODAL DE EDIÇÃO */}
      <SucessoModal open={openSucesso} mensagem={mensagemSucesso} />
      <ErroModal open={openErro} mensagem={mensagemErro} />
      <EditarProdutoDialog
        open={openDialog}
        produto={produtoSelecionado}
        setProduto={setProdutoSelecionado}
        onClose={() => setOpenDialog(false)}
        onSave={salvarEdicao}
      />

      <EditarFornecedorDialog
        open={openFornecedorDialog}
        fornecedor={fornecedorSelecionado}
        setFornecedor={setFornecedorSelecionado}
        onClose={() => setOpenFornecedorDialog(false)}
        onSave={salvarEdicaoFornecedor}
      />

      {/* MODAL DE CONFIRMAÇÃO DO FORNECEDOR */}
      <ConfirmacaoModal
        open={openConfirmacao}
        mensagem="Deseja realmente excluir este fornecedor?"
        onConfirm={confirmarExclusaoFornecedor}
        onCancel={() => setOpenConfirmacao(false)}
      />

      {/* MODAL DE CONFIRMAÇÃO DO PRODUTO */}
      <ConfirmacaoModal
        open={openConfirmacaoProduto}
        mensagem="Deseja realmente excluir este produto?"
        onConfirm={confirmarExclusaoProduto}
        onCancel={() => setOpenConfirmacaoProduto(false)}
      />
    </div>
  );
}

export default App;
