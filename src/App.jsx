import { useState } from "react";
import CardProduto from "./components/CardProduto";

export default function App() {
  const [fone, setFone] = useState(false);
  const [teclado, setTeclado] = useState(false);

  return (
    <main style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16, padding: 16 }}>
      <CardProduto nome="Fone Bluetooth" preco={199.9} adicionado={fone} onClick={() => setFone(!fone)} />
      <CardProduto nome="Teclado Mecânico" preco={349} adicionado={teclado} onClick={() => setTeclado(!teclado)} />
    </main>
  );
}