import { useState } from "react";

import Counter from "./components/Counter.jsx";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";
import Checkout from "./components/Checkout.jsx";

function App() {
    const produtos = [
        { id: 1, nome: "Teclado Mecânico", preco: 249.90 },
        { id: 2, nome: "Mouse Gamer", preco: 129.90 },
        { id: 3, nome: "Headset", preco: 189.90 },
        { id: 4, nome: "Mousepad", preco: 59.90 },
    ];

    const [carrinho, setCarrinho] = useState([]);
    const [ultimoAdicionado, setUltimoAdicionado] = useState(null);

    function adicionarProduto(produto) {
        setCarrinho((carrinhoAtual) => [...carrinhoAtual, produto]);
        setUltimoAdicionado(produto.id);
    }

    function removerProduto(index) {
        setCarrinho((carrinhoAtual) =>
            carrinhoAtual.filter((_, i) => i !== index)
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6 md:p-10">
            <header className="text-center mb-10">
                <h1 className="text-4xl font-bold text-gray-800">
                    Lunanda Store
                </h1>

                <p className="text-gray-500 mt-2">
                    Tecnologia e qualidade para você.
                </p>
            </header>

            <main className="max-w-5xl mx-auto">
                <Counter />

                <h2 className="text-2xl font-bold mt-12 mb-5">
                    Nossos produtos
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {produtos.map((produto) => (
                        <ProductCard
                            key={produto.id}
                            produto={produto}
                            aoAdicionar={adicionarProduto}
                            adicionado={ultimoAdicionado === produto.id}
                        />
                    ))}
                </div>

                <Cart
                    carrinho={carrinho}
                    aoRemover={removerProduto}
                />

                <Checkout />
            </main>

            <footer className="text-center text-gray-500 mt-12 pb-5">
                Desenvolvido por Lunanda © 2026
            </footer>
        </div>
    );
}

export default App;