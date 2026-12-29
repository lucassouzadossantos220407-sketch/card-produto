import styled from "styled-components";

const Card = styled.div`
  width: 100%;
  max-width: 280px;
  box-sizing: border-box;
  padding: 24px;
  border: 1px solid #dee2e6;
  border-radius: 12px;
  background-color: #fff;
  color: #212529;
  text-align: center;
`;

const Nome = styled.h3`
  margin: 0 0 8px;
  font-size: 1.25rem;
`;

const Preco = styled.p`
  margin: 0 0 16px;
  font-size: 1.5rem;
  font-weight: bold;
`;

const Botao = styled.button`
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 8px;
  color: #fff;
  cursor: pointer;
  background-color: ${(props) => (props.$adicionado ? "#198754" : "#6c757d")};
`;

export default function CardProduto({ nome, preco, adicionado, onClick }) {
  return (
    <Card>
      <Nome>{nome}</Nome>
      <Preco>R$ {preco.toFixed(2).replace(".", ",")}</Preco>
     <Botao $adicionado={adicionado} onClick={onClick}>
        {adicionado ? "Adicionado ao carrinho" : "Adicionar ao carrinho"}
      </Botao>
    </Card>
  );
}