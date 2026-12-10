function Cart({ carrinho, aoRemover }) {
    const total = carrinho.reduce(
        (soma, produto) => soma + produto.preco,
        0
    );

    return (
        <div className="bg-white rounded-xl shadow-md p-6 mt-8">
            <h2 className="text-2xl font-bold mb-5">
                Meu carrinho
            </h2>

            {carrinho.length === 0 ? (
                <p className="text-gray-500">
                    Seu carrinho está vazio.
                </p>
            ) : (
                <div className="space-y-4">
                    {carrinho.map((produto, index) => (
                        <div
                            key={index}
                            className="flex justify-between items-center border-b pb-3"
                        >
                            <div>
                                <p className="font-semibold">
                                    {produto.nome}
                                </p>

                                <p className="text-gray-500">
                                    R$ {produto.preco.toFixed(2).replace(".", ",")}
                                </p>
                            </div>

                            <button
                                onClick={() => aoRemover(index)}
                                className="text-red-600 hover:text-red-800 font-semibold"
                            >
                                Remover
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div className="border-t mt-5 pt-4 flex justify-between">
                <span className="font-bold">Total:</span>

                <span className="font-bold text-green-600">
                    R$ {total.toFixed(2).replace(".", ",")}
                </span>
            </div>
        </div>
    );
}

export default Cart;