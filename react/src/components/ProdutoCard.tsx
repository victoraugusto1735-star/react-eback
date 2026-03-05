type ProdutoProps = {
  id: number;
  nome: string;
  preco: number;
  imagem: string;
  descricao: string;
};

function ProdutoCard({ nome, preco, imagem, descricao }: ProdutoProps) {
  return (
    <div>
      <img src={imagem} alt={nome} width="200" />
      <h2>{nome}</h2>
      <p>{descricao}</p>
      <strong>R$ {preco}</strong>
    </div>
  );
}

export default ProdutoCard;