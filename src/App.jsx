import CardProduto from "./components/CardProduto";

export default function App() {
  return (
    <main style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16, padding: 16 }}>
      <CardProduto nome="Fone Bluetooth" preco={199.9} adicionado={true} />
      <CardProduto nome="Teclado Mecânico" preco={349} adicionado={false} />
    </main>
  );
}