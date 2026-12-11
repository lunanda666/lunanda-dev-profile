
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import Listagem from "./pages/Listagem";
import Detalhes from "./pages/Detalhes";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="listagem" element={<Listagem />} />
                    <Route path="item/:id" element={<Detalhes />} />
                    <Route
                        path="*"
                        element={
                            <h1 className="text-center text-3xl font-bold">
                                Página não encontrada
                            </h1>
                        }
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;