import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';
import Lista from './components/Lista';

function App() {
    const tecnologias = [
        "Python",
        "Java",
        "JavaScript",
        "React",
        "HTML e CSS"
    ];

    return (
        <>
            <Header />

            <main>
                <Card
                    titulo="Sobre mim"
                    descricao="Sou estudante de Engenharia da Computação e estou aprendendo desenvolvimento de software."
                />

                <Card
                    titulo="Meu objetivo"
                    descricao="Desenvolver soluções criativas utilizando tecnologia e programação."
                />

                <h2>Tecnologias que estou estudando</h2>

                <Lista itens={tecnologias} />
            </main>

            <Footer />
        </>
    );
}

export default App;