import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Card from "./components/Card.jsx";
import Lista from "./components/Lista.jsx";

function App() {
    const tecnologias = ["HTML", "CSS", "JavaScript", "React"];

    return (
        <>
            <Header />

            <main>
                <Card
                    titulo="Sobre mim"
                    descricao="Sou estudante de Engenharia da Computação e estou aprendendo a desenvolver aplicações com React."
                />

                <Card
                    titulo="Meu objetivo"
                    descricao="Aprender a criar interfaces, organizar componentes e desenvolver projetos cada vez melhores."
                />

                <h2>Tecnologias que estou estudando</h2>

                <Lista itens={tecnologias} />
            </main>

            <Footer />
        </>
    );
}

export default App;