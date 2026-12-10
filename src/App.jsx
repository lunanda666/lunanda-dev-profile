import Button from './components/Button';
import Badge from './components/Badge';
import Input from './components/Input';
import Card from './components/Card';
import Alert from './components/Alert';

function App() {
    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <header className="max-w-4xl mx-auto mb-10">
                <h1 className="text-4xl font-bold text-gray-900">
                    Lunanda UI
                </h1>

                <p className="text-gray-600 mt-2">
                    Minha biblioteca de componentes React com Tailwind CSS.
                </p>
            </header>

            <main className="max-w-4xl mx-auto space-y-10">

                {/* BOTÕES */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">Buttons</h2>

                    <div className="flex flex-wrap gap-3">
                        <Button variant="primary">Primary</Button>
                        <Button variant="danger">Danger</Button>
                        <Button variant="secondary">Secondary</Button>
                    </div>
                </section>

                {/* BADGES */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">Badges</h2>

                    <div className="flex flex-wrap gap-3">
                        <Badge variant="success">Success</Badge>
                        <Badge variant="warning">Warning</Badge>
                        <Badge variant="danger">Danger</Badge>
                        <Badge variant="info">Info</Badge>
                    </div>
                </section>

                {/* INPUTS */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">Inputs</h2>

                    <div className="max-w-md space-y-4">
                        <Input
                            label="Nome"
                            placeholder="Digite seu nome"
                        />

                        <Input
                            label="E-mail"
                            type="email"
                            placeholder="seuemail@exemplo.com"
                        />

                        <Input
                            label="Senha"
                            type="password"
                            placeholder="Digite sua senha"
                        />
                    </div>
                </section>

                {/* CARDS */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">Cards</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card
                            titulo="Sobre mim"
                            descricao="Sou estudante de Engenharia da Computação e estou aprendendo desenvolvimento de software."
                        />

                        <Card
                            titulo="Meu objetivo"
                            descricao="Desenvolver soluções criativas utilizando tecnologia e programação."
                        />
                    </div>
                </section>

                {/* ALERTS */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">Alerts</h2>

                    <div className="space-y-3">
                        <Alert variant="success">
                            Operação realizada com sucesso!
                        </Alert>

                        <Alert variant="error">
                            Ocorreu um erro ao processar sua solicitação.
                        </Alert>

                        <Alert variant="warning">
                            Atenção! Verifique os dados informados.
                        </Alert>
                    </div>
                </section>

            </main>

            <footer className="text-center text-gray-500 mt-16">
                Lunanda © 2026 — Construindo conhecimento, um código por vez.
            </footer>

        </div>
    );
}

export default App;