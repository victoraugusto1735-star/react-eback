import { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";

type Produto = {
  id: number;
  nome: string;
  preco: number;
  imagem: string;
  descricao: string;
};

function Home() {

  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);

  // simulação de carregamento
  useEffect(() => {
    setTimeout(() => {
      const produtosMock: Produto[] = [
        {
          id: 1,
          nome: "mouse attack shark x6",
          preco: 199.9,
          imagem: "./img/mouse.png",
          descricao: "Mouse gamer com sensor de alta precisão pra deixar seu jogo no nivel de um prop."
        },
        {
          id: 2,
          nome: "Teclado Mecânico",
          preco: 349.9,
          imagem: "./img/teclado.png",
          descricao: "Teclado mecânico RGB com switches rápidos."
        },
        {
          id: 3,
          nome: "mouse pad vidro",
          preco: 259.9,
          imagem: "./img/mousepad.png",
          descricao: "Mouse pad vidro com surface texturizada."
        }
      ];

      setProdutos(produtosMock);
      setCarregando(false);

    }, 2000);
  }, []);

  // states do formulário
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const novoProduto: Produto = {
      id: produtos.length + 1,
      nome,
      preco: Number(preco),
      imagem: "./img/mouse.png",
      descricao
    };

    setProdutos([...produtos, novoProduto]);

    setNome("");
    setPreco("");
    setDescricao("");
  };

  return (
    <div>
      <h1>Lista de Produtos</h1>

      {/* FORMULÁRIO */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome do produto"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Preço"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          required
        />

        <textarea
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
        />

        <button type="submit">Adicionar Produto</button>
      </form>

      {/* CARREGANDO */}
      {carregando ? (
        <p>Carregando produtos...</p>
      ) : (
        produtos.map((produto) => (
          <ProdutoCard
            key={produto.id}
            nome={produto.nome}
            preco={produto.preco}
            imagem={produto.imagem}
            descricao={produto.descricao}
          />
        ))
      )}
    </div>
  );
}

export default Home;