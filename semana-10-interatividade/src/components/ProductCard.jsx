function ProductCard({ produto, aoAdicionar, adicionado }) {
    return (
        <div className="bg-white rounded-xl shadow-md p-5">
            <h3 className="text-lg font-bold text-gray-800">
                {produto.nome}
            </h3>

            <p className="text-gray-500 my-3">
                R$ {produto.preco.toFixed(2).replace(".", ",")}
            </p>

            <button
                onClick={() => aoAdicionar(produto)}
                className={`w-full py-2 rounded-lg font-semibold transition ${
                    adicionado
                        ? "bg-green-600 text-white"
                        : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
            >
                {adicionado ? "Adicionado ✓" : "Adicionar ao carrinho"}
            </button>
        </div>
    );
}

export default ProductCard;