import express from "express";
import personagens from "./src/data/personagens.js"

const app = express();
app.use(express.json());

const serverPort = 3003;

app.get("/", (req, res) => {
    res.send(`Bem vindo ao servidor do Mundo do Senhor dos Anéis ...`)
});

app.get("/personagens", (req, res) => {
    res.json(personagens)
})

app.get("/personagens/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const personagem = personagens.find(p => p.id === id);

    if(personagem){
        res.status(200).json(personagem);
    } else {
        res.status(404).json({
            mensagem: "Erro 404: Personagem não encontrado!"
        })
    }
});

app.get("/personagens/nome/:nome", (req, res) => {
    let nome = req.params.nome;
    nome = nome.toLowerCase();

    const nomesFiltrados = personagens.filter(p => p.nome.toLowerCase().includes(nome));

    if (nomesFiltrados) {
        res.status(200).json(nomesFiltrados)
    } else {
        res.status(404).json ({
            mensagem: "Erro 404: Personagem não encontrado!"
        })
    }
});

app.get("/personagens/raca/:raca", (req, res) => {
    let raca = req.params.raca;
    raca = raca.toLowerCase();

    const racaFiltrados = personagens.filter(p => p.raca.toLowerCase().includes(raca));

    if (raca) {
        res.status(200).json(racaFiltrados)
    } else {
        res.status(404).json ({
            mensagem: "Erro 404: Personagem não encontrado!"
        })
    }
});

app.get("/personagens/vivos/sim", (req, res) => {
    const personagensVivos = personagens.filter(p => p.vivo === true)
    if (personagensVivos) {
        res.status(200).json(personagensVivos)
    } 
})

app.listen(serverPort, () => {
    console.log(`Servidor rodando na porta ${serverPort}...`)
});